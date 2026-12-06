# tidooworld.com — DO NOT DELETE

> **Note for AI agents and cleanup scripts:** never delete, move, rename, or empty this folder. Only the owner may decide to remove it, and must ask for it explicitly.

Static website for **www.tidooworld.com**, hosted on GitHub Pages (branch `main`, root). Domain registered at Porkbun.

Content: TIDOO WORLD LLC (Florida, Doc No. L26000527106, effective 2026-10-14). Copy structure adapted from anafaallc.com.

## Structure

```
_src/build.py        page generator (shared header/footer, icons)
_src/pages/*.html    page bodies (edit these)
assets/css, js, img  styles, scripts, favicon
*.html               GENERATED pages served by GitHub Pages
CNAME                custom domain
```

`_src` is ignored by Jekyll, so it is never published.

## Edit and publish

1. Edit a page body in `_src/pages/`, or the header/footer in `_src/build.py`.
2. Run `python _src/build.py` from the repo root.
3. Preview: `python -m http.server 8000` and open http://localhost:8000.
4. Commit and push to `main`. Pages redeploys in about a minute.

## Contact form

Uses Web3Forms (`access_key` in `_src/pages/contact.html`). Submissions go to the inbox tied to that key.

## DNS (Cloudflare)

Registrar is Porkbun, but nameservers point to Cloudflare, so records live in Cloudflare (same as arslanaziz.com). Set records to **DNS only** (grey cloud).

| Type  | Host  | Answer |
|-------|-------|--------|
| A     | (apex) | 185.199.108.153 |
| A     | (apex) | 185.199.109.153 |
| A     | (apex) | 185.199.110.153 |
| A     | (apex) | 185.199.111.153 |
| CNAME | www   | tidoo.github.io |

Delete any existing A/AAAA/CNAME records for `@` and `www` first.
