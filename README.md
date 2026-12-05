# REMfood.com: static rebuild (December 2026)

- `site/`: the website, plain HTML/CSS/JS with no forms or server code. Pushes to `main` deploy it to dev.remfood.com (see `DEPLOY.md`).
- `original-wordpress-archive/`: the old one-page WordPress site and its media, kept locally only (not in the repo).
- `PLACEHOLDER-PHOTOS.md`: the photos still needed and how to swap each one in.

## Pages
Home `/` · About `/about/` · Career `/career/` · Portfolio `/portfolio/` · Press `/press/` · Consulting `/consulting/` · plus `404.html`.

## Before launch
1. **Contact email:** none supplied yet. Add it as a mailto button in `site/consulting/index.html` (see the comment above "Contact email to follow").
2. **Social links:** the footer Instagram and LinkedIn links are `#` in every page; search for `TODO: replace #`.
3. **HTTPS:** turn on the free Let's Encrypt certificate for remfood.com in the Dreamhost panel; `.htaccess` redirects all traffic to https.
4. **Plan's "before publishing" checks:** verify job titles, chronology and biographical claims (the copy follows the plan and omits dates on purpose), confirm links and mobile layouts.
5. Replace placeholders (see `PLACEHOLDER-PHOTOS.md`).

## Previewing locally
From the `site` folder run `python3 -m http.server` and open http://localhost:8000 (double-clicking the HTML files won't follow the clean folder links).
