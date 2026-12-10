# Columbia Cares — GitHub + Cloudflare Pages

A static community resource guide with a Cloudflare Pages Functions API and a Cloudflare D1 moderation queue. The public site can use the free `*.pages.dev` address; a custom domain is optional.

## What is included

- `public/`: public website and confirmation page.
- `public/admin/`: private-by-token submission review portal.
- `functions/api/submissions.js`: validates and stores public submissions as pending.
- `functions/api/admin/`: token-protected review endpoints.
- `functions/api/organizations.js`: returns approved new organization listings to the public directory.
- `migrations/0001_create_submissions.sql`: D1 schema.
- `wrangler.toml`: Cloudflare Pages and D1 configuration template.

**Important publishing behavior:** approving a submission whose type is “New organization listing” makes it appear in the public Organizations directory. Other types (updates, donation needs, volunteer opportunities, research links, corrections/removals) are marked reviewed but require an administrator to manually update the relevant website content. The dashboard explains this before review.

## 1. Put the project in GitHub

1. Create a GitHub account if needed, then create a new **public** or **private** repository named `columbia-cares`. A private repository is fine for Cloudflare Pages Git integration.
2. Upload the **contents** of this project folder (the `public`, `functions`, and `migrations` folders plus `wrangler.toml`, `README.md`, and `.gitignore`) to the repository root. Do not upload `.dev.vars` or any real secret.
3. Commit the files to the `main` branch.

## 2. Create the Cloudflare Pages site

1. Create/sign in to a Cloudflare account.
2. In **Workers & Pages**, create a Pages project and connect the GitHub repository.
3. Select the `main` production branch. Set the framework preset to **None**. Set the build command to blank / no build command and the build output directory to `public`.
4. Deploy. Cloudflare will publish the static site and discover the root-level `functions/` directory. The initial site will have a `*.pages.dev` address.
5. Each push to `main` will trigger a production deployment; branch previews can be used for testing.

## 3. Create the D1 database

From Cloudflare's dashboard, open **Workers & Pages → D1 SQL Database** and create a database named `columbia-cares-db`. Or use Wrangler: `npx wrangler d1 create columbia-cares-db`.

Copy the database ID into `wrangler.toml`, replacing `REPLACE_WITH_YOUR_D1_DATABASE_ID`. Commit that change. In the Pages project settings, ensure the D1 binding is available to the Pages Functions with variable name **DB** and database **columbia-cares-db**. If you manage bindings in the dashboard instead of Wrangler, keep the same binding name.

Apply the schema from the project root:

```bash
npx wrangler d1 execute columbia-cares-db --remote --file=migrations/0001_create_submissions.sql
```

You can also run the SQL in `migrations/0001_create_submissions.sql` in the D1 console.

## 4. Set the administrator secret

Generate a long random token (at least 32 random bytes). Do not put it in GitHub, the HTML, or this README. In the Cloudflare Pages project, open **Settings → Variables and Secrets → Add** and add a secret named `ADMIN_TOKEN` with the token as its value. Redeploy if Cloudflare requests it. For local development, copy `.dev.vars.example` to `.dev.vars` and use a separate local token. `.dev.vars` is ignored by Git.

The review portal is at `/admin/`. Enter the secret to load pending submissions. The token is kept in the browser's session storage until that tab/session ends. Add a Cloudflare Access policy for `/admin/*` and `/api/admin/*` as an additional layer if available on your account. The API also requires the `ADMIN_TOKEN` bearer secret.

## 5. Protect the public submission endpoint

The API includes required-field checks, size limits, HTTPS-only website links, a honeypot field, and no public read access to pending submissions. Before announcing the form publicly, add a Cloudflare WAF/rate-limiting rule for `POST /api/submissions` (for example, a modest per-IP limit) and test it. Do not collect client names, case notes, health information, or other sensitive personal information. Set a retention policy for rejected submissions and delete them when no longer needed.

## 6. Test before launch

1. Open the `pages.dev` site and submit a test “New organization listing” using a test email and non-sensitive details.
2. Confirm it appears at `/admin/` and cannot be viewed from a public API request.
3. Approve it and confirm it appears in the public Organizations directory.
4. Submit a test update and verify it is not automatically published; manually incorporate the verified change if appropriate.
5. Test rejection, invalid email, missing required fields, and the honeypot.
6. Check mobile layout and all external links.

## Security and maintenance notes

- The administrator token is a shared-secret MVP, not a full multi-user identity system. Restrict access to the admin path with Cloudflare Access and rotate the token if it is exposed. For multiple administrators, use an identity-based authentication flow before launch.
- The current API does not email administrators; check `/admin/` periodically. Email alerts can be added later through a trusted email provider.
- Approved new listings are rendered with HTML escaping and are limited to reviewed entries. Verify organization information, eligibility, addresses, hours, donation policies, and volunteer requirements before approval.
- The site is an information guide, not an emergency referral or intake service.
- Keep a backup/export of D1 submissions and review the queue regularly.

## Local preview

Static preview: open `public/index.html`. To test Pages Functions and D1 locally, install Node.js and Wrangler, configure a local D1 database and `.dev.vars`, then run `npx wrangler pages dev public`.
