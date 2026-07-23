# WIBR Website

Static, responsive website for WIBR.

## Files

- `index.html` - page structure and all sections
- `booking.html` - consultation form page
- `styles.css` - responsive visual system, button flip animation, layout
- `script.js` - mobile menu, contact menu, reveal animation, English/Maltese language switch
- `assets/favicon.svg` - favicon
- `site.webmanifest` - PWA metadata
- `robots.txt` - crawler starter file

## Before Launch

1. Confirm that `development@wibr.com` and `marketing@wibr.com` are the intended inboxes.
2. Confirm ownership of the configured Formspree form.
3. Confirm the production canonical URL remains `https://wibr.pro/`.
4. Review the Maltese copy with a native speaker before publishing if legal or high-trust accuracy matters.

## Deployment

Upload all files to any static host:

- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages
- WordPress custom HTML/theme integration

## Local Preview

Open `index.html` directly in a browser, or run a local static server:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.
