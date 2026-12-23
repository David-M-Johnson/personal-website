# davidmcqueston.com

I wanted a place to keep my [projects](https://davidmcqueston.com/projects) and [writing](https://davidmcqueston.com/writing) together. If you’d rather ask a question than look through all of it, you can [ask the chatbot](https://davidmcqueston.com/chat). If you’d like to ask me directly, you can send me an email or leave a voice memo on the [homepage](https://davidmcqueston.com).

This repository contains the Next.js frontend. I deploy the API for the chatbot and voice memos separately. The [earlier version of the site](https://github.com/David-M-Johnson/site) includes the retrieval and citation code and a short example you can run offline.

## Development

Use Node 22 and Python 3.11 or newer. Run these commands from the repository root.

```sh
npm ci
python3 scripts/published.py
NEXT_PUBLIC_API_ORIGIN=https://david-cite-api-gvyzwp77za-uk.a.run.app npm run dev
```

I keep the source files for my writing and the chatbot’s private notes out of this repository. The build downloads the published articles, images, fonts and PDFs and checks each one against the SHA-256 digests in [the manifest](content/published.json). Git ignores the directories that hold those files. Keep a working copy of the public export outside this repository. To build from that copy, use `python3 scripts/published.py --from-export /path/to/export`.

The [project list](content/projects.ts) and [updates](content/now.json) are in `content/`. Page layouts and components are in `app/` and `components/`. New design assets go in `public/design/`. Keep private documents, original writing, indexes, data exports, API credentials and backend files out of Git. Stage files individually and check the diff before pushing.

## Releases

GitHub Actions runs the résumé terminal tests and builds the site on each pull request. A push to `main` also deploys the static site to Cloudflare Workers and checks the live revision, homepage, projects, writing and chat. If the build can’t retrieve or verify a file, it stops before deployment.

To replace a public file, publish the reviewed copy first, then update its digest. For the résumé and CV, attach the two PDFs to a GitHub release under their existing filenames. Update both tags in `release_assets` and both hashes in the same commit. That lets the build get the new PDFs while the site is still serving the old ones. Offline imports and export verification use local files only.

If the live checks fail, investigate the mismatch. You can roll back to the previous working version in Cloudflare.
