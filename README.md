# Chamali Galagoda · portfolio

## Local preview

Run these commands from the repository root with Node.js 22 or later. No package installation is needed. After building, you can also open `preview/index.html` directly.

```powershell
node build.mjs
node serve.mjs
```

Open [the preview](http://127.0.0.1:4173/) and press Ctrl+C in that terminal to stop the server. If the preview is already running, rebuild and refresh. A clean clone builds all eight pages with the approved portrait and four event photographs. The CV, source documents and generated output stay out of Git.

## Update the site

- Edit `layout.mjs` for navigation, the single profile image, the academic email, introduction and highlights.
- Edit `life.mjs` for the rest of the homepage, internships, education, societies, sport and hosting. Edit `work.mjs` for the project list, case studies and coursework.
- Edit `static/site.css` for type, colour and layouts. `static/site.js` handles the mobile menu and keyboard-accessible image viewer.
- Edit `art.mjs` and run `node art.mjs` here to regenerate the conceptual SVGs. Keep any future scientific figures separate, credited and cleared. Use the existing figure and figcaption markup for the enlargement controls.
- Place only approved images in `static/photos/` as full-size and 320px WebP pairs, e.g. `portrait.webp` and `portrait-sm.webp`. The build requires both sizes. Update dimensions, alt text, captions and credit in `media.mjs` when replacing images. The homepage uses the original photo background in a responsive arched frame.
- For a CV update, replace the sanitized `Chamali-Galagoda-CV.pdf` in `../review/media/` for local previews. Never use the original CV as a drop-in replacement. Use the private review report for checks.
- Register new pages and descriptions in `build.mjs`. Prefix internal links with `~/` to support hosting in a subdirectory. Keep the asset list explicit.
- Rebuild with `node build.mjs`. Check a phone and a desktop, the mobile menu, arrow keys, Escape, academic address, PDF and image credits.

## GitHub Pages

The [Pages workflow](https://github.com/Dineth14/Chamali_portfolio/actions/workflows/pages.yml) builds and checks the site on pushes to `main`. The repository's Pages publishing source must be **GitHub Actions**. Every build gets the site address from GitHub and checks links, assets, canonical URLs and the sitemap. Only `dist/` is packaged. The Pages build includes the approved image pairs listed in `media.mjs` and checks the photo references on each relevant page. PDFs are excluded. Visitors can request the CV by email.

After Chamali approves the copy, public academic email and images, open the workflow, choose **Run workflow** on **main**, tick the publish checkbox and run it. Leaving the box unchecked runs the checks only. The deployment job reports the published address.

To test the Pages build locally from a clean checkout, use PowerShell.

```powershell
$env:PUBLIC_BASE = 'https://dineth14.github.io/Chamali_portfolio/'
node build.mjs --pages
node check-pages.mjs
```

Archive any previous `dist/` before rebuilding. Never deploy the local preview or the repository root. The separate `--release` mode can include media from `../approved/` for an authorized local export when `CONTENT_APPROVED=yes`. The Pages workflow does not use that mode.

