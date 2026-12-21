# Malaysia Tattoo Guide

Static site for https://malaysia.nick.tattoo, in Chinese (`/zh/`) and English (`/en/`).

- Edit `src/` (home, fine line), `scripts/build.mjs` (other pages) or `scripts/styles.mjs` (five style pages).
- Run `node scripts/build.mjs`, then commit the output. Never edit `zh/`, `en/`, `index.html`, `404.html`, `sitemap.xml` or `robots.txt` by hand.
- `scripts/site.json`: site address, GA4 id, date of the last content change.
- `CNAME` binds the domain. Do not remove it.
