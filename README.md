# [davidmcqueston.com](https://davidmcqueston.com/)

[Projects](https://davidmcqueston.com/projects) · [Writing](https://davidmcqueston.com/writing) · [Ask the chatbot](https://davidmcqueston.com/chat)

My projects, papers and poems. You can leave me a voice memo on the homepage.

I built the frontend in Next.js and deploy the API separately. The [earlier version](https://github.com/David-M-Johnson/site) includes a citation check you can run offline.

## Development

Use Node.js 22 and Python 3.11 or newer.

```sh
npm ci
python3 scripts/published.py
NEXT_PUBLIC_API_ORIGIN=https://david-cite-api-gvyzwp77za-uk.a.run.app npm run dev
```

Edit [projects](content/projects.ts) and [updates](content/now.json) in `content/`. The build checks each published article and asset against the [manifest](content/published.json). Keep original documents, chatbot notes, credentials and generated files out of Git.

<details>
<summary>Releases and offline builds</summary>

## Releases

[GitHub Actions](.github/workflows/site.yml) tests the résumé terminal and builds the site on pull requests. Pushes to `main` deploy to Cloudflare Workers and [check the live site](scripts/live.sh). If a release fails verification, check the mismatch before rolling back to a reviewed version.

For the résumé and CV, attach both reviewed PDFs to a GitHub release under their existing filenames. Update both tags in `release_assets` and both SHA-256 digests together. The export check rejects unlisted PDFs.

Keep a copy of the public export outside the repo. To use it offline, replace the download step with `python3 scripts/published.py --from-export /path/to/export`. After `npm run build`, run `python3 scripts/published.py --verify`.

</details>
