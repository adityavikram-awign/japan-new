# Awign Japan — collector site (playful redesign)

Japanese-first (JA / EN) landing page and sign-up form for the household video programme in Japan. Mascot: Awi (アウィ), an apprentice robot (original artwork, inline SVG in `mascot.js`).

Static HTML/CSS/JS. No build step. Deploy as its own Vercel project (Framework: Other, no build command, output directory = root).

## Files

| File | What it is |
|---|---|
| `index.html`, `app.js`, `pop.css` | Homepage |
| `join.html`, `join.js`, `join.css` | Sign-up form → Google Sheet, then LINE button / QR |
| `mascot.js`, `icons.js` | Mascot and illustrations |
| `i18n.js` | All JA/EN copy + `CONFIG` (org code, LINE link, form endpoint, videos) |
| `privacy.html`, `terms.html` (+ `styles.css`, `legal.css`, `legal.js`) | Legal pages |
| `apps-script/Code.gs` | Google Apps Script that writes sign-ups to the Sheet |

## Flow

Every sign-up button opens `join.html`, every time. The LINE add-friend link and QR code show only after the form is sent.

## Config (`i18n.js` → `CONFIG`)

- `ORG_CODE`: `4P2F6RJE`
- `COMMUNITY_URL`: `https://line.me/R/ti/p/@775evhxu`
- `FORM_ENDPOINT`: Apps Script web-app URL ending in `/exec`. Blank = preview mode (nothing saved).
- `PAY_ACCOUNTS`, `SOCIAL`: still empty.

Still 準備中 in the copy: hourly rate, payment method, recommended head mount, Japanese app video.
