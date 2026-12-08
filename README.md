# nettashoenfeld.com

The website of Netta Shoenfeld, published with GitHub Pages from the `main` branch.
Everything is plain HTML, so a change pushed to `main` is live a minute or two later.

## Files

| File | What it is |
|---|---|
| `index.html` | The live page: introduction, contact details, emergency numbers. Styles are inside the file. |
| `site.js` | Small behaviours for `index.html`: header shadow, scroll bar, reveal-on-scroll, "copy address" button. |
| `thanks.html` | "Thank you" page for a contact form. Only used by the draft below. Hidden from search engines. |
| `404.html` | Shown for addresses that do not exist. |
| `index-full.html` | **Draft** of a fuller site (treatment areas, FAQ, contact form). Not linked from the live page and hidden from search engines, but anyone with the address can open it. |
| `fonts/` | The Heebo font, served from the site itself instead of Google Fonts. |
| `og-image.jpg` | The picture shown when the site is shared on WhatsApp, Facebook, LinkedIn. |
| `favicon.*`, `apple-touch-icon.png` | Browser-tab and home-screen icons. |
| `netta.jpeg` | The portrait in the hero. |
| `sitemap.xml`, `robots.txt`, `googleb2680a17e2e2fb9e.html` | Search-engine files. |
| `CNAME` | Tells GitHub Pages the site's domain. Do not remove. |

## Two things to know before editing

**1. The Analytics snippet is locked by a fingerprint.**
`index.html`, `thanks.html` and `404.html` each start with a `Content-Security-Policy` line. It allows scripts only from this site and from Google Analytics, plus one short inline script (the Analytics settings) identified by a `sha256-…` fingerprint. If that inline script is edited, even by one space, browsers will silently block it and Analytics stops until the fingerprint is updated. To recompute it:

```
python3 - <<'EOF'
import re, hashlib, base64
html = open('index.html', encoding='utf8').read()
script = re.search(r'<script>(.*?)</script>', html, re.S).group(1)
print('sha256-' + base64.b64encode(hashlib.sha256(script.encode()).digest()).decode())
EOF
```

Any other inline `<script>` or `onclick="…"` added to these pages will also be blocked. Put behaviour in `site.js` instead.

**2. Analytics is set to statistics only.**
The settings script switches off every advertising use of the data (`ad_storage`, `ad_user_data`, `ad_personalization` are `denied`). Keep it that way: this is a therapy practice, and visits should not feed advertising profiles.

## Before the fuller draft goes live

`index-full.html` has a contact form that sends enquiries through FormSubmit, an outside service, with its spam check switched off. Before using it: confirm Netta is comfortable with a third party handling enquiry emails, switch the spam check back on, and review the draft's wording and the emergency numbers.
