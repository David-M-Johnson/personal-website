# davidmcqueston.com

Next.js static frontend for [davidmcqueston.com](https://davidmcqueston.com). The chat and voice memo clients call a separately deployed API.

## Development

Use Node 22 and Python 3.11 or newer. From the repository root, run

```sh
npm ci
python3 scripts/published.py
NEXT_PUBLIC_API_ORIGIN=https://david-cite-api-gvyzwp77za-uk.a.run.app npm run dev
```

The public build uses rendered article fragments, images, fonts and PDFs from the live site. The manifest in `content/published.json` pins their SHA-256 digests. Files are restored to ignored directories. To work from an existing public static export instead, use `python3 scripts/published.py --from-export /path/to/export`. Keep a known-good export outside the repo for recovery.

Edit the project list in `content/projects.ts`, updates in `content/now.json`, and page components in `app/` and `components/`. New design assets can go in `public/design/`. Never add private documents, original writing, indexes, data exports, API credentials or backend files. Stage explicit paths and inspect the staged diff before pushing.

## Releases

Pull requests run the terminal tests and static build. Pushes to main additionally publish a Worker version and verify the live revision and four pages. A missing or altered dependency stops the build before upload. To update an external dependency, publish the reviewed public version first, then update its manifest digest. For the résumé and CV, attach the two public PDFs to a GitHub release with their existing filenames. Set the corresponding tags in `release_assets` and update the two hashes in the same change. The build can use that release while the site still serves the previous PDFs. Offline imports and export verification check local files only. A failed post-deployment check needs investigation. Use the previous healthy version in Cloudflare for rollback.
