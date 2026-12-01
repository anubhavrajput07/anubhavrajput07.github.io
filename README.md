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
| `menu.js` | Menu, footer, contact e-mail and countdown, shared by all pages |
| `style.css` | Shared styles (colours at the top) |
| `home.css` | Extra styles for the home page only |
| `_template.html` | Starting point for a new page (not published) |
| `images/`, `fonts/` | Banner, favicon, Lato font (SIL OFL) |

## Common updates

- **Show or hide a page in the menu:** set `show: true` / `false` in `menu.js`.
- **Show or hide any block:** add or remove the class `hidden`.
- **News:** add a new `<li>` at the top of the News timeline in `index.html`.
- **Important dates:** update both `index.html` and `call-for-papers.html`; also the "Paper Submission" card at the top of `index.html`.
- **After changing CSS/JS:** raise the `?v=` number in the `<link>`/`<script>` tags so browsers load the new version.
- **Contact e-mail:** set `SITE.email` in `menu.js` and the Contact box in `index.html`.
- **Committee member:** add `<li><span class="name">Name</span><span class="aff">Affiliation, Country</span></li>` in `committees.html`.
- **Add a page:** copy `_template.html`, then add it to `menu.js`.
- **Banner:** `images/banner.jpg` is "West Lake Panorama at Dusk" by Yinweichen
  ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:West_Lake_Panorama_at_Dusk.jpg)),
  licensed CC BY-SA 4.0. Keep the photo credit in the footer (`menu.js`) as long as this photo is used.
  To change the photo, replace `images/banner.jpg` (about 1920 px wide) and update the credit.

## Publishing

Push to the `main` branch. GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root)
updates the site within a few minutes.
