# REMfood.com: static rebuild (December 2026)

- `site/`: the website. Upload the **contents** of this folder to the remfood.com web directory on Dreamhost (SFTP), replacing the WordPress files. Plain HTML/CSS/JS plus one small PHP file for the inquiry form.
- `original-wordpress-archive/`: the old one-page WordPress site (HTML) and every image/logo from its media library, kept as the plan asked.
- `PLACEHOLDER-PHOTOS.md`: the photos still needed and how to swap each one in.

## Pages
Home `/` · About `/about/` · Career `/career/` · Portfolio `/portfolio/` · Press `/press/` · Consulting `/consulting/` · plus `/thank-you/` (after the form) and `404.html`.

## Before launch
1. **Inquiry form:** open `site/contact.php` and set `$TO` to the inbox that should receive inquiries. Until then the form shows a "could not send" page. The From address `website@remfood.com` must be on a domain hosted at Dreamhost.
2. **Social links:** the footer Instagram and LinkedIn links are `#` in every page; search for `TODO: replace #`.
3. **HTTPS:** turn on the free Let's Encrypt certificate in the Dreamhost panel; `.htaccess` then redirects all traffic to https.
4. **Plan's "before publishing" checks:** verify job titles, chronology and biographical claims (the copy follows the plan and omits dates on purpose), confirm links, the form and mobile layouts.
5. Replace placeholders (see `PLACEHOLDER-PHOTOS.md`).

## Previewing locally
From the `site` folder run `python3 -m http.server` and open http://localhost:8000 (double-clicking the HTML files won't follow the clean folder links) (the form needs a PHP host to actually send).
