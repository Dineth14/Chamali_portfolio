# Chamali Galagoda · portfolio

## Local preview

Open [preview/index.html](preview/index.html) directly. For a local server, run these commands from the portfolio folder in PowerShell with Node.js 22 or later.

```powershell
node build.mjs
node serve.mjs
```

Open [the preview](http://127.0.0.1:4173/) and press Ctrl+C in that terminal to stop the server. If the preview is already running, rebuild and refresh. The build needs no package install. It expects the six prepared WebP files and reviewed draft PDF under the adjacent private folder `../review/media/`. Keep that folder with the local workspace. The repository excludes the generated preview and private originals.

## Update the site

- Edit `layout.mjs` for navigation, portrait captions, the academic email, introduction and highlights.
- Edit `life.mjs` for the rest of the homepage, internships, education, societies, sport and hosting. Edit `work.mjs` for the project list, case studies and coursework.
- Edit `static/site.css` for type, colour and layouts. `static/site.js` handles the mobile menu, portraits and keyboard-accessible image viewer.
- Edit `art.mjs` and run `node art.mjs` here to regenerate the conceptual SVGs. Keep any future scientific figures separate, credited and cleared. Use the existing figure and figcaption markup for the enlargement controls.
- For new photographs, add two WebP sizes, remove metadata and update the width, height, alt text and caption in `photos`. The first portrait uses a custom CSS clip from `portrait.mjs`. When replacing it, remove the `.frame div:first-child img` rule or revise the outline. Review the credit in the footer.
- For a CV update, replace the sanitized `Chamali-Galagoda-CV.pdf` in the private media folder. Never use the original CV as a drop-in replacement. Use the private review report for checks.
- Register new pages and descriptions in `build.mjs`. Prefix internal links with `~/` to support hosting in a subdirectory. Keep the asset list explicit.
- Rebuild with `node build.mjs`. Check a phone and a desktop, the mobile menu, arrow keys, Escape, academic address, PDF and image credits.

## Future public build

The preview is for local review only. Never publish the workspace, the repository root, the preview folder or the private review directory. Keep the source repository private pending consent.

After Chamali approves the final text, academic email, photo rights and CV, place only the authorized media under `../approved/` using the same filenames as the preview inputs. Set `PUBLIC_BASE` to the confirmed full HTTPS site address including any project path and trailing slash. Set `CONTENT_APPROVED` to `yes` only after approval. Run `node build.mjs --release` to generate a fresh `dist/` including a sitemap, absolute sharing image URLs and canonical links. Archive an earlier dist before rebuilding. Inspect the output and verify its PDF link. This command performs no upload. Only the contents of dist are intended for GitHub Pages or another static host, and publishing requires separate permission.

