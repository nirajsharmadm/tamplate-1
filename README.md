# BazaarVistaar Template Studio

Five original **fictional, static website starter designs**, in a single Astro project. Each template has a distinct art direction, its own sample content, and five accessible responsive pages: home, about/story, offerings, resources and contact.

| ID | Example brand | Intended sector |
|---|---|---|
| wealth | Saanjh Wealth | Mutual fund distributor |
| clinic | Asterwell Clinic | Clinic / healthcare |
| cafe | Mitti & Mugs | Café / local hospitality |
| studio | Northline Studio | Professional service / consultancy |
| creator | Avi Creative | Creator / consultant |

All names, sample copy and original illustrations are demonstration content. No working transactions, contact submissions, tracking, claims of real regulatory registration, or actual client data are included. All demo pages have noindex and a visible demo strip; robots.txt also blocks indexing. **These starters are not automatically compliant, medically approved or production-ready merely by building them.**

## Getting started

Use Node.js 22.12+ (tested with Node 24).

```sh
npm ci
npm run dev
npm run build
npm run preview
npm run check
```

The catalogue is at `/`. The five demos are at `/templates/wealth/`, `/templates/clinic/`, `/templates/cafe/`, `/templates/studio/` and `/templates/creator/`.

To export one demo without the catalogue, at the root of its own domain:

```sh
npm run build:client -- wealth
```

This creates `client-build/wealth/` (five static pages). Swap `wealth` for any template ID.

## Client customisation checklist

1. Copy the project to a private client repository; choose the template ID.
2. Edit the selected object in `src/data/templates.js`. Replace names, tagline, service details, address, hours, disclaimers and all sample wording. Use only verified contact details, credentials, services and links. Avoid unverified logos and outcomes.
3. Theme variables and distinctive layouts are in `src/styles/site.css`. Replace the editable monogram in `src/components/Logo.astro` with a client-approved identity. Original SVG illustrations in `src/components/Illustration.astro` can be replaced with approved visual assets.
4. Update the contact page deliberately. It contains a **disabled demonstration fieldset**, not a functioning contact form. Add a verified phone/email link or approved inquiry/appointment provider only after checking consent, privacy, data retention and applicable compliance. Do not collect sensitive data via ordinary inquiry forms.
5. Review sector-specific wording, disclosures, published policies, accessibility, current content and contact paths with the business. Financial-service and clinical examples require appropriate review by the client’s designated compliance or professional reviewer. The per-template `checks` entries in the config identify key review topics.
6. Remove demo labels, noindex, placeholder disabled form, and robots restrictions only after the owner explicitly approves the fully verified release. Set the real canonical URLs, contact footer, privacy policy and sitemap as appropriate. Re-run the build and accessibility/link checks.
7. Serve the export's static files on a suitable host. Set the production build command and output location to the selected build's folder. No paid hosting or external integrations are configured.

## Original demo catalogue on GitHub Pages

The checked-in `docs/` folder is generated for the project subpath `/tamplate-1/`, not for a client's root-domain site. Rebuild with:

```sh
npm ci
npm run build:pages
```

For a different repository name, set `PAGES_BASE` to the desired slash-delimited subpath before building. In repository Settings > Pages, the owner can choose **Deploy from a branch**, **main**, **/docs**. This repository includes only a demonstration catalogue; no live deployment or Pages settings are configured by this build.

## Files

- `src/data/templates.js` — editable demo content and sector review notes.
- `src/pages/[...slug].astro` — shared static routes and catalogue.
- `src/components/` — editable logo and original illustrations.
- `src/styles/site.css` — shared responsive rules and five distinct theme treatments.
- `scripts/` — single-template and Pages build scripts, plus static result checks.

