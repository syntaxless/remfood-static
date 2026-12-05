# REMfood.com: Chef Robert Moore

A static, type-led résumé site (plain HTML/CSS/JS, no forms or server code). Pushes to `main` deploy it to dev.remfood.com; pushes to `production` deploy it to remfood.com (see `DEPLOY.md`).

## Pages
Home `/` · About `/about/` · Career `/career/` · Press `/press/` · Consulting `/consulting/` · plus `404.html`.

The earlier layout built from the redevelopment plan (with photo placeholders and a portfolio gallery) is kept at tag `v1-plan-layout` and branch `snapshot/plan-layout`.

## Before launch
1. **Verify the facts:** dates, job titles and chronology come from the previous remfood.com biography. Check them with Chef Moore.
2. **Contact email:** add it as a mailto button in `site/consulting/index.html` (see the comment above "Contact email to follow").
3. **Social links:** the footer Instagram and LinkedIn links are `#` on every page; search for `TODO: replace #`.
4. **HTTPS:** turn on the free certificate for remfood.com in the Dreamhost panel.

## Previewing locally
From the `site` folder run `python3 -m http.server` and open http://localhost:8000.

## Photography

Files in `site/assets/img/photos/` are resized copies with camera metadata removed
(`name-<width>.jpg`). `kitchen-*` and `dining-*` are used as atmosphere only, with no
captions about who or where. `rosa-*` are Rosa Ristorante menu photos. Originals are
not kept in this repository.

## Résumé

The Career page links to `site/assets/docs/Chef-Robert-Moore-Resume.pdf`. To update it, replace that file with a new PDF of the same name.
