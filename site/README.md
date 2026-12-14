# Workshop participant site

Static Astro site for the HBKU CPP ArcGIS Pro faculty workshop.

**Live URL (after Pages is enabled):** https://decision-labs.github.io/hbku-arcgis-course-2026/

## Local

```bash
cd site
npm install
npm run dev
```

Open the URL Astro prints (base path is `/hbku-arcgis-course-2026/`).

```bash
npm run build    # → dist/
npm run preview  # preview the build
```

## Content

| Page | Source |
|------|--------|
| Home | `three-day-outline.md` |
| Day 1 slides | `site/src/data/day1-slides.ts` (opening arc + Deckset/pptx gap fill; see `notes/day-01-pptx-gap-pass.md`) |
| Day 1 exercise | adapted from `labs/day-01-first-map.md` |
| Data links | `site/src/data/drive-links.json` → Google Drive shares |
| Drive folder tree | `gdrive/` |
| Week feedback | `site/src/pages/feedback/index.astro` → Formspree `xpprdowr` |

## Google Drive links

1. Upload `gdrive/` to Drive.  
2. Share start folders.  
3. Paste URLs into `src/data/drive-links.json`.  
4. Rebuild and redeploy.

## GitHub Pages

Workflow: `.github/workflows/pages.yml` builds `site/` and deploys `site/dist` on push to `main` (and `workflow_dispatch`).

In the GitHub repo: **Settings → Pages → Source: GitHub Actions**.

Do not publish `server`, credentials, or raw `Day-*.zip` through this site.
