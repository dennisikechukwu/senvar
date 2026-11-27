# Senvar Brand Kit

Creative direction 01 | 26 November 2026

**Working-name status:** A Brazilian technology company already uses SENVAR for software, AI, automation and data services: https://senvar.com.br/sobre/. This kit is an independent creative concept, not an affiliation, name-availability guarantee or trademark clearance. Resolve the name overlap before public launch.

## Start here

Open `09_Preview/index.html` to review the actual assets, or read `01_Guidelines/Senvar_Brand_Identity_Concept.pdf`.

## Included

- `01_Guidelines`: brand guide and generated identity concept board.
- `02_Logos`: horizontal, wordmark, symbol and stacked layouts; plum, ivory, citron, black and white; SVG, transparent PNG and vector PDF.
- `03_Favicons`: SVG favicon, seven-size ICO, 16/32/48 px PNGs, 180 px Apple icon, 192/512 px Android icons, maskable versions, 150 px Microsoft tile, web manifest and HTML setup snippet.
- `04_Social`: 1024 px avatar, 1584 x 396 LinkedIn cover, 1200 x 630 sharing card and 1080 px square post, each as editable SVG and PNG.
- `05_Web`: CSS design tokens, font-face rules, a button starter and locally hosted WOFF2 fonts.
- `06_Colours`: JSON tokens, RGB/hex CSV and GIMP palette.
- `07_Fonts`: original TTF fonts and their supplied Open Font Licence files.
- `08_Stationery`: front/back SVG business-card concepts and a two-page 85 x 55 mm PDF; see print notes.
- `09_Preview`: local browser gallery.

## Logo use

Use the plum horizontal logo on ivory and the ivory logo on plum. Use citron on dark backgrounds only. PNG logos have transparent backgrounds; ivory and white files may look blank in a white preview. The SVG lettering is converted to paths, so it does not require installed fonts. Shapes remain editable in Figma, Illustrator or Inkscape.

The production master is the flat geometric SVG system in `02_Logos/SVG`. It is a simplified vector interpretation of the identity board, not an exact pixel trace of the generated shading. The icon, social assets and stationery all use this same vector master. Do not crop logos from the concept-board image.

Keep clear space of at least half the wordmark height around a logo. Start at 100 px minimum width for horizontal logos and 24 px for standalone symbols; use the supplied favicon files for smaller browser icons. Do not stretch, rotate, add shadows or change the palette.

## Website installation

1. Copy the contents of `03_Favicons` into the website's public root (for Next.js, typically `public/`). Add the tags from `head-snippet.html` to the document head, or map the same files through the framework's metadata API. Do not use both methods if they duplicate tags.
2. Copy `05_Web` as a unit so that `brand.css` can resolve its relative `fonts/` URLs. Import or link the stylesheet. It is a starter; merge its body and heading rules with your application's styles.
3. Copy the needed SVG logos and social-sharing image into your site's public assets. Use a real absolute deployed URL when adding an Open Graph image.
4. If deploying under a subpath, update the root-relative HTML icon paths and `browserconfig.xml`, and check the manifest's relative start URL and scope.
5. The manifest configures icons and launch metadata only. It does not make a complete offline-capable PWA.

## Palette and typography

Plum #241C2B / Ivory #F5F3ED / Citron #D6F268 / Muted #706976 / Mist #DCD8DF.

Manrope 600-700 for headlines and wordmark foundation; IBM Plex Sans 400-500 for body and UI; IBM Plex Mono 400 for occasional labels. The tagline is proposed copy: **Clear thinking. Solid systems.**

## Printing and licences

Logo PDFs are vector artwork in RGB. Stationery is concept artwork without bleed or personal contact details; obtain a printer-specific proof and colour conversion before printing. Fonts carry the licence texts in `07_Fonts`; retain these when distributing font files. No third-party logos, client claims or stock photographs are included.

## Scope

This is a complete starter identity asset kit, not a finished website or a legal name clearance. The website shown in the generated board is a visual mockup. SVG masters take precedence over the illustrative board for production.
