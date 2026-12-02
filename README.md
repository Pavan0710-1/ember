# EMBER

EMBER is a fictional wood-fired restaurant in Fitzroy, Melbourne, designed and developed as a hospitality portfolio project for [PAVANP](https://pavanp.me). It includes 15 public-facing routes, with food and drinks menus, a QR table menu, a gallery, and interactive demos for reservations, events, contact, takeaway and gift vouchers.

Astro generates ordinary HTML, CSS, JavaScript, fonts and images. Once published on a static host, the site runs independently of ChatGPT, OpenAI APIs, a development machine, a database, or a paid integration.

## Run locally

Use Node.js 24 LTS and npm. On machines with nvm, run `nvm use` first.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro. To check the production version, run `npm run build` and then `npm run preview`. For a foreground server in the Codex Cloud shell, append `-- --ignore-lock` to the preview command.

## Deploy to a static host

The build output is `dist/`. Set `SITE_URL` to the final HTTPS origin when you know it so the build can generate canonical URLs, social previews and the XML sitemap. Build with the published origin.

```sh
SITE_URL=https://your-project.pages.dev npm run build
```

- **Cloudflare Pages (free tier).** Connect the dedicated Ember repository in Pages. Set the build command to `npm run build`, output directory to `dist`, and runtime to Node.js 24. Set `SITE_URL` to the chosen Pages origin. Alternatively, create a Pages project with Direct Upload and upload the contents of `dist/`. If you build before the host assigns an origin, set the assigned URL and rebuild for the final upload.
- **GitHub Pages.** This project’s `gh-pages` branch holds the generated site. In the Ember repository’s Settings → Pages, choose **Deploy from a branch**, then select **gh-pages** and **/ (root)**. The site uses GitHub’s project address `https://pavan0710-1.github.io/ember/`. To refresh that branch, build with `SITE_URL=https://pavan0710-1.github.io BASE_PATH=/ember npm run build`. Replace the contents of a local `gh-pages` checkout with the contents of `dist/`, keep an empty `.nojekyll` file at the branch root, and commit and push the changes. For another repository, adjust the host and base path before building.
- **Other static hosts.** Upload the complete contents of `dist/`, including `_astro/` and the route directories. Use a host that serves directory index files so direct page links such as `/reservations/` work. Use the generated `404.html` as the custom error page if supported. Enable HTTPS for clipboard access and sharing.

The QR code uses the currently served URL. Print the QR only after deployment, then scan it on a separate phone to verify it opens the public site. A host-provided subdomain works without any DNS changes.

## Adapt EMBER for a client

| Change | Location |
| --- | --- |
| Restaurant name, descriptor, location, phone, email, hours, timezone, currency and portfolio link | `src/lib/content.js`, `business` |
| Navigation, page titles and descriptions, editorial copy, FAQs, menu disclosures and social metadata | `src/lib/content.js`, `primaryNav`, `footerNav`, `pages`, `home`, `editorial`, `faqs` and `seo` |
| Menu categories, dish/drink names, AUD prices, pairings, dietary labels, allergens and takeaway eligibility | `src/lib/content.js`, `menu` and `drinks`. Keep item IDs unique and stable. |
| Reservation window, service days, seating times, guest limits and occasions | `src/lib/content.js`, `reservation`. Update `business.hours` and the public service summary together. |
| Voucher denominations, quantity limit and pickup options | `src/lib/content.js`, `ordering` |
| Photography and alt text | `public/images/` and the `images` map in `src/lib/content.js`. Update both sizes of the hero image together. |
| Palette, fonts and responsive layout | `src/styles/site.css` design tokens and the Fontsource imports in `src/layouts/Site.astro` |
| Page layouts and form fields | `src/pages/`, `src/components/` and `src/layouts/Site.astro` |
| Animation timing, parallax and particles | `animation` in `src/lib/content.js`, `src/lib/motion.js` and the reduced-motion styles in `src/styles/site.css` |

The stock site uses original generated imagery for its fictional dishes, dining room and kitchen. Replace it with the client’s own or licensed photography. The bundled Instrument Sans, Instrument Serif and Barlow Condensed fonts are SIL Open Font License fonts distributed by Fontsource. GSAP is distributed under its standard license. Check the package licences if redistributing the foundation.

For an actual restaurant, replace the fictional copy and confirm address, prices, images and all dietary and allergen declarations with the business. The demo’s cart stores product IDs and quantities in local storage. Form values stay in memory through review, then clear after simulated confirmation. There is no booking inventory, enquiry delivery, voucher redemption, payment collection or user account. For live operation, connect the relevant flows to a real booking or payment provider or an independently hosted service that handles validation, availability and sensitive data server-side. Use the portfolio disclosures while the site is a demonstration.

## Verify

```sh
npx playwright install chromium
npm test
```

The suite builds and tests the static output, checks date availability and cart arithmetic, and exercises all page routes, the reservation and checkout flows, menu filters, QR generation, gallery keyboard controls, mobile navigation, no-JavaScript browsing and automated accessibility. For a pre-installed browser, set `CHROMIUM_PATH` to its executable path.

After deploying, test the live QR and direct page links on a phone, inspect the sitemap for the final origin, and run the flows using sample contact details.

## Tasting menus, seating and the stoneware study

Edit the `tastings` course IDs and `seats` descriptions in `src/lib/content.js`. The tasting page derives the indicative total from the dish prices. The booking form accepts a recognised experience or seating preference from the page URL, then checks the chosen date and time again before confirmation. A real restaurant should approve each menu variant and its ingredients before publication.

The opening photograph and ingredient studies are original generated assets. The interactive stoneware uses original lathed geometry, procedural glaze texture, copper rims and a spoon in Three.js (MIT). Opening the viewer loads its renderer locally. Drag horizontally or use the arrow keys to turn it. Escape closes the viewer. Resizing, pointer input and scrolling request frames while the study is visible. Closing it releases its GPU resources. The photograph remains available on devices without WebGL.

For a separate root-domain hosting configuration, build with the actual domain as `SITE_URL` and `BASE_PATH=/`. The existing GitHub project Pages branch uses the repository subpath.

The homepage floor plan links the selected setting to both reservations and the tasting planner. Configure the settings in `seats` and the course-by-course drink IDs in `pairingFlights` in `src/lib/content.js`. The planner prices each drink from the bar menu, shows the full indicative total per guest, and passes the experience, seating and pairing to the booking form.
