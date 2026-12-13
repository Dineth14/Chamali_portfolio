# Chamali Galagoda · portfolio

## Local preview

Run these commands from the repository root with Node.js 22 or later. No package installation is needed. After building, you can also open `preview/index.html` directly.

```powershell
node build.mjs
node serve.mjs
```

Open [the preview](http://127.0.0.1:4173/) and press Ctrl+C in that terminal to stop the server. If the preview is already running, rebuild and refresh. A clean clone builds all eight pages with a CG monogram, text-led event sections and an email link to request the CV. All personal and event photographs, the CV and the generated output stay out of Git.

## Update the site

- Edit `layout.mjs` for navigation, the single profile image, the academic email, introduction and highlights.
- Edit `life.mjs` for the rest of the homepage, internships, education, societies, sport and hosting. Edit `work.mjs` for the project list, case studies and coursework.
- Edit `static/site.css` for type, colour and layouts. `static/site.js` handles the mobile menu and keyboard-accessible image viewer.
- Edit `art.mjs` and run `node art.mjs` here to regenerate the conceptual SVGs. Keep any future scientific figures separate, credited and cleared. Use the existing figure and figcaption markup for the enlargement controls.
- The optional private folder `../review/media/` holds the full-size and 320px WebP pair for each image, e.g. `portrait.webp` and `portrait-sm.webp`. The supported names are `portrait`, `podium`, `colours-2024`, `colours-2025` and `techno-2026`. Update dimensions, captions, alt text and attribution in `media.mjs` when replacing images. For a new portrait, revise the outline in `portrait.mjs` or remove the `.frame img` clip in the CSS. Keep the private folder outside the repository.
- For a CV update, replace the sanitized `Chamali-Galagoda-CV.pdf` in the private media folder. Never use the original CV as a drop-in replacement. Use the private review report for checks.
- Register new pages and descriptions in `build.mjs`. Prefix internal links with `~/` to support hosting in a subdirectory. Keep the asset list explicit.
- Rebuild with `node build.mjs`. Check a phone and a desktop, the mobile menu, arrow keys, Escape, academic address, PDF and image credits.

## GitHub Pages

The [Pages workflow](https://github.com/Dineth14/Chamali_portfolio/actions/workflows/pages.yml) builds and checks the site on pushes to `main`. The repository's Pages publishing source must be **GitHub Actions**. Every build gets the site address from GitHub and checks links, assets, canonical URLs and the sitemap. Only `dist/` is packaged. The Pages build always excludes local photographs and PDFs, including any in the approved folder. It uses a monogram and a CV request link.

After Chamali approves the site copy and public academic email, open the workflow, choose **Run workflow** on **main**, tick the publish checkbox and run it. Leaving the box unchecked runs the checks only. The deployment job reports the published address.

To test the Pages build locally from a clean checkout, use PowerShell.

```powershell
$env:PUBLIC_BASE = 'https://dineth14.github.io/Chamali_portfolio/'
node build.mjs --pages
node check-pages.mjs
```

Archive any previous `dist/` before rebuilding. Never deploy the local preview or the repository root. The separate `--release` mode can include media from `../approved/` for an authorized local export when `CONTENT_APPROVED=yes`. The Pages workflow does not use that mode.

