# WISE 2027 Website

Website of the 28th International Conference on Web Information Systems Engineering (WISE 2027),
1–5 November 2027, Hangzhou, China.

A plain static site (HTML + CSS + one small JavaScript file), built on the structure of the
COCOON 2027 site and hosted on GitHub Pages. No build step: open `index.html` in a browser to preview.

## Structure

| File / folder | Purpose |
|---|---|
| `index.html` | Home |
| `call-for-papers.html` | Call for Papers |
| `committees.html` | Organising Committee |
| `keynotes.html`, `program.html`, `registration.html`, `venue.html`, `sponsors.html` | Prepared pages, not in the menu yet ("Coming soon") |
| `cfp-print.html` | One-page printable Call for Papers (source of the PDF) |
| `download/WISE2027-CFP.pdf` | The CFP as a PDF (linked from Home and Call for Papers) |
| `menu.js` | Menu, footer, contact e-mail, countdown and **important dates**, shared by all pages |
| `style.css` | Shared styles (colours at the top) |
| `home.css` | Extra styles for the home page only |
| `_template.html` | Starting point for a new page (not published) |
| `tools/make-cfp-pdf.js` | Rebuilds the CFP PDF (not published) |
| `images/`, `fonts/` | Banner photo, sharing image, favicon, Lato font (SIL OFL) |
| `robots.txt`, `sitemap.xml` | For search engines |

## Common updates

- **Important dates:** edit `SITE.dates` in `menu.js` — the ONLY place. They appear on Home
  (timeline and "Paper Submission" card), Call for Papers and the printable CFP.
  Then rebuild the PDF (see below).
- **Contact e-mail:** set `SITE.email` in `menu.js`.
- **Show or hide a page in the menu:** set `show: true` / `false` in `menu.js`.
- **Publish a prepared page:** fill in its sections, delete its "Coming soon" block, remove `hidden`
  from `<div class="page-body hidden">`, set `show: true` in `menu.js`, and add it to `sitemap.xml`.
- **Show or hide any block:** add or remove the class `hidden`.
- **News:** add a new `<li>` at the top of the News timeline in `index.html`.
- **Committee member:** add `<li><span class="name">Name</span><span class="aff">Affiliation, Country</span></li>` in `committees.html`.
- **Add a page:** copy `_template.html`, then add it to `menu.js`.
- **After changing CSS/JS:** raise the `?v=` number in all `<link>`/`<script>` tags so browsers load the new version.
- **CFP PDF:** after changing dates or CFP text, run `node tools/make-cfp-pdf.js` (needs Playwright:
  `npm install playwright`), or open `cfp-print.html` in Chrome and *Print → Save as PDF* (A4, background graphics on),
  then replace `download/WISE2027-CFP.pdf`.
- **Sharing preview:** `images/og-image.jpg` (1200 × 630) is shown when the link is shared.
  The page titles and descriptions for sharing are the `og:` tags in each page's `<head>`.
- **Banner:** `images/banner.jpg` is "West Lake Panorama at Dusk" by Yinweichen
  ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:West_Lake_Panorama_at_Dusk.jpg)),
  licensed CC BY-SA 4.0. Keep the photo credit in the footer (`menu.js`) and in `cfp-print.html`
  as long as this photo is used (the sharing image uses it too).

## Publishing

Push to the `main` branch. GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root)
updates the site within a few minutes.
