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

## Future public build

The preview is for local review only. Never publish the workspace, the repository root, the preview folder or the private review directory. Keep the source repository private pending consent.

After Chamali approves the final text, academic email, photo rights and CV, place only the authorized media under `../approved/` using the same filenames as the preview inputs. Set `PUBLIC_BASE` to the confirmed full HTTPS site address including any project path and trailing slash. Set `CONTENT_APPROVED` to `yes` only after approval. Run `node build.mjs --release` to generate a fresh `dist/` including a sitemap, absolute sharing image URLs and canonical links. Archive an earlier dist before rebuilding. Inspect the output and verify its PDF link. This command performs no upload. Only the contents of dist are intended for GitHub Pages or another static host, and publishing requires separate permission.

