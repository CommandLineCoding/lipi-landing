# Lipi landing page

The website for [Lipi](https://github.com/CommandLineCoding/lipi), the offline document scanner for Android. It is a static Astro site, deployed to Cloudflare as Workers static assets.

## Develop

Needs Node 22 and pnpm.

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm check      # type check
pnpm build      # writes dist/
```

Fonts (Roboto and Roboto Mono) are fetched from Fontsource at build time and served from the site itself, so the built page makes no third-party requests.

## Where things are

- `src/data.ts` holds the copy that repeats: roadmap, goals, issues, footer links.
- `src/components/` has one file per section of the page.
- `src/styles/global.css` has the colour tokens (the `.dark` class switches the privacy section and footer to the dark set) and shared styles.
- `src/assets/screens/` has the phone mockups exported from the Figma design. Replace them with real screenshots when the app is released.

Numbers that change, such as the open-issue count in the contribute section, are written by hand with the date they were counted.

## Deploy

`.github/workflows/deploy.yml` builds on every push and pull request.

- Push to `main`: deploys to the `lipi-landing` Worker with `wrangler deploy`.
- Pull request from a branch in this repository: uploads a preview version.
- Pull request from a fork: builds and type-checks only, because GitHub does not give fork pull requests access to secrets.

Set two repository secrets once:

```sh
gh secret set CLOUDFLARE_API_TOKEN
gh secret set CLOUDFLARE_ACCOUNT_ID
```

The API token needs the "Edit Cloudflare Workers" template permissions, plus Zone read and Workers Routes edit on the `commandlinecoding.in` zone. The site is served at `lipi.commandlinecoding.in` through the custom domain entry in `wrangler.jsonc`.
