# Deployment structure

This is intentionally a monorepo. It produces two Cloudflare Pages deployments:

1. Columbia Cares volunteering site, with the administrator portal at `/admin/` and API Functions in the same Pages project.
2. First Steps assistance site, deployed from `first-steps/` as a separate Pages project.

The admin portal is a distinct protected area, not a third public site. This preserves the existing working API and D1 setup instead of duplicating backend code across three deployments.
