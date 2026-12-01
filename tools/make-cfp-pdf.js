// Regenerates download/WISE2027-CFP.pdf from cfp-print.html.
// Run from the repository root after changing dates (menu.js) or CFP text:
//   npm install playwright   (once, if not installed)
//   node tools/make-cfp-pdf.js
const path = require("path");
const { chromium } = require("playwright");

(async () => {
  const root = path.resolve(__dirname, "..");
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("file://" + path.join(root, "cfp-print.html"));
  await page.waitForTimeout(500);   // fonts and photo
  await page.pdf({
    path: path.join(root, "download", "WISE2027-CFP.pdf"),
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true
  });
  await browser.close();
  console.log("Wrote download/WISE2027-CFP.pdf");
})();
