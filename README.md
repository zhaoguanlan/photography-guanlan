# Guanlan Photography

Static portfolio site for a Hangzhou-based photography brand.

## Structure

- `index.html` - homepage and featured portfolio groups.
- `works.html` - full portfolio gallery with category filters.
- `clients.html` - legacy redirect to `works.html`.
- `pricing.html` - session pricing.
- `assets/portfolio/` - deploy-safe WebP image assets generated from the local grouped originals.
- `assets/photography/` - earlier XHS-sourced WebP assets kept as backup/reference material.
- `assets/js/gallery-data.js` - group metadata, homepage selections, captions, tags, and photo order.
- `assets/js/site.js` - renders grouped galleries and opens the same-group lightbox navigation.

## Source Photo Groups

The local source images are organized in `/Users/zhaoguanlan/摄影/所有修`.

- `01_...` through `24_...` contain the selected portfolio groups.
- `00_分组预览/contact-sheet-all.jpg` is a visual contact sheet for checking the grouping.
- `分组清单.tsv` records each original image and its assigned group.

The website currently uses 211 generated WebP images from 24 groups. Homepage display excludes the graduation groups and shows 21 groups in reverse numeric order, so later groups appear first. The works page shows all 24 groups and filters them as `campus`, `rooftop`, `duo`, `graduation`, or `other`.

When adding or replacing source photos later, update `assets/portfolio/` and `assets/js/gallery-data.js` together so the homepage, gallery filters, and lightbox stay in sync.

## Deployment Name

Suggested public project name: `photography-guanlan`.

This folder can be deployed as a plain static site on GitHub Pages, Vercel, Netlify, or Cloudflare Pages. No build step is required.

## GitHub Pages

The expected public URL is:

`https://zhaoguanlan.github.io/photography-guanlan/`

To publish:

1. Create a public GitHub repository named `photography-guanlan`.
2. From this folder, run `git push -u origin main`.
3. In GitHub, open Settings -> Pages and set the source to `main` / `/root`.
4. Wait for Pages to finish publishing, then open the URL above.
