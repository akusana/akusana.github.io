# akusana.pl – refreshed site (Dec 2026)

Plain Jekyll, own lightweight theme (photo sidebar like the old Hydejack look), no Hydejack, no external requests at all (no Google Fonts / Analytics / embedded map; the map is a link; Roboto Slab and Noto Sans are self-hosted in `assets/fonts`).
Replaces the Hydejack v9 version in `akusana.github.io`; same URLs; the page text was reviewed, condensed and reworded (see the page files).

## Edit

- Page text: the `*.md` files in the root (Markdown). `index.md` = home page ("O mnie" section under the hero).
- Contact data, phone, address, menu: `_config.yml` (used by header, footer, contact page and the schema.org markup).
- Home page intro (headline, lead, buttons): `_layouts/home.html`.
- Look: `assets/css/site.css` (colours are variables at the top). Sidebar photo: `assets/img/sidebar-bg.*` (desktop) and `banner-bg.*` (mobile). Mobile menu script: `assets/js/nav.js`.
- Images: `{% include picture.html name="…" w="…" h="…" alt="…" %}` expects `assets/img/<name>-<w>.{avif,webp,jpg}`.

## Preview locally

    bundle install
    bundle exec jekyll serve      # http://127.0.0.1:4000

## Deploy (GitHub Pages)

Works with the standard "deploy from branch" Pages build (only Liquid + jekyll-sitemap). Copy these files over the
contents of the `akusana.github.io` repo (delete the old Hydejack files, `vendor/`, `_site/`, `_sass/`, `_data/`,
`_featured_categories/`), commit, push. Keep "Enforce HTTPS" on in the repo's Pages settings.

## SEO / security notes

- Per-page `<title>`, meta description, canonical, Open Graph / Twitter card, `sitemap.xml`, `robots.txt`.
- JSON-LD: `MedicalBusiness` + `LocalBusiness` (address, phone, geo) on home and contact; breadcrumbs on the other pages.
- No third-party content is loaded: the map on /kontakt/ is a link to Google Maps (an embedded iframe was removed, so no consent banner is needed).
- Content-Security-Policy via `<meta>` (self only, no inline styles), referrer policy; GitHub Pages cannot send custom
  HTTP headers, so `frame-ancestors`/HSTS preload are not possible there.
- Still to add after you decide: opening hours (`openingHours` in `_includes/jsonld.html`), a Google Business Profile
  link in `sameAs`.
