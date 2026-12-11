# Columbia Cares — Monorepo for the community websites

This repository keeps the Columbia Cares volunteering website, First Steps assistance website, and administrator portal in one GitHub repository.

## Repository layout

- `public/` — Columbia Cares public volunteering, donation, and community directory website.
- `public/admin/` — administrator review portal for submissions. It is a separate folder/path, protected by the admin API token; it is not a third public-facing website.
- `first-steps/public/` — First Steps website for people experiencing homelessness or housing instability.
- `functions/` — Cloudflare Pages Functions for submissions, approved organization listings, and administrator review.
- `migrations/` — Cloudflare D1 database schema.
- Your existing root `wrangler.toml` — keep the version already in GitHub because it contains your real D1 database ID.

## Cloudflare deployment setup

### 1. Existing Columbia Cares project

Keep the existing Cloudflare Pages project connected to this repository and the `main` branch. Use:

- Framework preset: None
- Build command: blank
- Build output directory: `public`
- Root directory: repository root (blank / `.`)

This deploys the volunteering website at `/` and its administrator portal at `/admin/`. The root `functions/` directory supplies its API routes. Keep the existing D1 binding named `DB` and the secret `ADMIN_TOKEN` configured in this Pages project. Keep the existing root `wrangler.toml` already in your GitHub repository. It should contain your real D1 database UUID; do not replace it with a placeholder or the example file from an older package.

### 2. First Steps project

Create a second Cloudflare Pages project connected to the same GitHub repository. Use:

- Project name: `first-steps-columbia`
- Production branch: `main`
- Framework preset: None
- Build command: blank
- Root directory: `first-steps`
- Build output directory: `public`

The `first-steps/wrangler.toml` file sets its output directory relative to that folder. If Cloudflare still reports an output path outside the repository, check the project's Root directory and Wrangler configuration-file path; do not use `../public`.

### 3. Keep the sites connected

The Columbia Cares homepage includes a visible “Find help now” link to the First Steps site. After First Steps deploys, confirm its actual `pages.dev` URL. If Cloudflare assigned a different URL, replace `https://first-steps-columbia.pages.dev/` in `public/index.html` and commit the change.

## Important admin and database notes

- The administrator portal is at `/admin/` on the Columbia Cares Pages project. It is not made private just because it is in a folder. Keep the `ADMIN_TOKEN` secret configured in Cloudflare and add a Cloudflare Access policy for `/admin/*` and `/api/admin/*` where available.
- Do not commit `.dev.vars` or any real secrets. `.dev.vars.example` is a template only.
- The D1 database must be bound to the Columbia Cares Pages project with binding name `DB`.
- Preserve the root `wrangler.toml` already in your GitHub repository; it must contain the actual D1 database ID from your existing Cloudflare database. This update package intentionally does not include a replacement root config file.
- The admin API uses the same backend as the Columbia Cares suggestion form. New submissions remain pending until reviewed.

## How to update with AI

Ask the AI to edit only the relevant file(s), preserving the rest of the repository:

- Columbia Cares public site: `public/index.html`
- First Steps site: `first-steps/public/index.html`
- Admin portal: `public/admin/index.html`
- API/backend: files under `functions/`

Upload the changed files to their existing paths in GitHub and commit to `main`. Cloudflare will automatically redeploy the connected project(s). A change under `first-steps/` triggers the First Steps deployment; a change under `public/` or `functions/` affects the Columbia Cares project.

## Before public launch

Verify all provider contact information, service availability, eligibility, addresses, hours, and volunteer requirements directly with each organization. First Steps is an information guide, not an intake service or guarantee of shelter availability. Call providers before traveling. Do not publish confidential shelter locations or collect sensitive client information.
