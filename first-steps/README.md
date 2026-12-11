# First Steps Columbia — Cloudflare Pages site

This is the public-facing help guide for people experiencing homelessness or housing instability in Columbia, South Carolina. It is separate from the Columbia Cares donor/volunteer website.

## Deploy as a second site from the same GitHub repository

1. Add the `first-steps/` folder from this package to the root of your existing `columbia-cares` GitHub repository. Do not replace the existing root `functions/`, `migrations/`, `wrangler.toml`, or `public/` folders.
2. In Cloudflare, open **Workers & Pages → Create application → Pages → Connect to Git** and select the same GitHub repository.
3. Name the new project `first-steps-columbia`. Set production branch to `main`, framework preset to **None**, build command blank, and **Root directory** to `first-steps`. Set build output directory to `public`.
4. Deploy. The second website will receive its own `*.pages.dev` address.
5. After deployment, update the `https://first-steps-columbia.pages.dev/` link in the Columbia Cares navigation/footer if Cloudflare assigns a different project URL.

## Important content notes

- This site is a navigation aid, not an intake service or guarantee of a bed, meal, appointment, or benefit. Call before traveling.
- Provider hours, eligibility, phone numbers, locations, and referral processes can change. Verify every listing with the provider before public launch.
- Confidential shelter locations (including Toby's Place) must not be published.
- This version uses a searchable directory, Google Maps search links on each card, and an embedded Google My Map (collected resources map, `mid=1D_Wa3DEF2gyWYMurneSzpboD3az005Q`) in the Map section. It does not store visitor searches or personal information. Confidential shelter locations are not shown on the map.
- Emergency danger: 911. South Carolina service referrals: 211. Veterans homeless support: 877-424-3838.
