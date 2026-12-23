"""Restore only public files from an existing release. Never read private sources."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import quote, urlsplit
import json
import re
import sys
import time

manifest = json.loads(Path("content/published.json").read_text())
origin = "https://davidmcqueston.com/"
offline = Path(sys.argv[2]) if len(sys.argv) == 3 and sys.argv[1] == "--from-export" else None
verify = sys.argv[1:] == ["--verify"]
out = Path("out")


def fetch(path, article=False):
    if path.startswith("/") or ".." in Path(path).parts:
        raise ValueError(path)
    if verify or offline:
        return ((out if verify else offline) / (path + ".html" if article else path)).read_bytes()
    req = Request(origin + quote(path), headers={"User-Agent": "PersonalWebsiteBuild/1.0"})
    for attempt in range(4):
        try:
            with urlopen(req, timeout=45) as response:
                if not response.url.startswith(origin):
                    raise ValueError("Unexpected redirect: " + path)
                return response.read()
        except OSError:
            if attempt == 3:
                raise RuntimeError("Unavailable public resource: " + path) from None
            time.sleep(2 ** attempt)


def release_asset(path, tag):
    """Allow only named public documents from this repository's own releases."""
    if path not in {"media/Resume.pdf", "media/david-mcqueston-cv.pdf"} or not re.fullmatch(r"[\w.-]+", tag):
        raise ValueError("Invalid release asset: " + path)
    url = "https://github.com/David-M-Johnson/personal-website/releases/download/"
    req = Request(url + tag + "/" + Path(path).name, headers={"User-Agent": "PersonalWebsiteBuild/1.0"})
    with urlopen(req, timeout=45) as response:
        target = urlsplit(response.url)
        if target.scheme != "https" or target.hostname not in {
            "github.com", "release-assets.githubusercontent.com", "objects.githubusercontent.com"
        }:
            raise ValueError("Unexpected release host")
        return response.read()


def restore_asset(entry):
    path, expected = entry
    tag = manifest.get("release_assets", {}).get(path)
    try:
        data = fetch(path)
    except RuntimeError:
        if verify or offline or not tag:
            raise
        data = b""
    # Bootstrap only changed public PDFs. The normal export and integrity
    # checks always inspect the actual files, without a network fallback.
    if tag and not (verify or offline) and sha256(data).hexdigest() != expected:
        data = release_asset(path, tag)
    if sha256(data).hexdigest() != expected:
        raise ValueError("Changed public asset: " + path)
    if not verify:
        target = Path("public") / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)


def restore_post(post):
    slug = post["writingSlug"]
    if not re.fullmatch(r"[a-z0-9_-]+", slug):
        raise ValueError("Invalid route")
    html = fetch("writing/" + slug, article=True)
    parts = re.findall(rb'<div class="news-prose [^"]*">(.*?)</div>', html, re.S)
    if len(parts) != 2 or sha256(b"\x00".join(parts)).hexdigest() != post["sha256"]:
        raise ValueError("Changed public article: " + slug)
    if not verify:
        Path(".published").mkdir(exist_ok=True)
        Path(".published", slug + ".json").write_text(json.dumps([p.decode() for p in parts]))


with ThreadPoolExecutor(max_workers=5) as pool:
    list(pool.map(restore_post, manifest["articles"]))
    list(pool.map(restore_asset, manifest["assets"].items()))
print(f'Checked {len(manifest["articles"])} articles and {len(manifest["assets"])} assets')
if verify:
    for route in ["index", "projects", "chat", "writing", "now", "about", "resume"]:
        if not (out / (route + ".html")).read_text().startswith("<!DOCTYPE html>"):
            raise ValueError("Invalid route: " + route)
    for path in out.rglob("*"):
        if path.is_file() and path.suffix.lower() == ".pdf" and path.relative_to(out).as_posix() not in manifest["assets"]:
            raise ValueError("Unlisted PDF in static export: " + str(path))
        if path.is_file() and (path.suffix.lower() in {".md", ".sqlite3", ".db", ".pem", ".key"} or path.name.startswith(".env")):
            raise ValueError("Unexpected private input in static export")
