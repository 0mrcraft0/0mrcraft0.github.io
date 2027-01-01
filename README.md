# Neon Ghost portfolio

Personal portfolio, built with HTML, CSS and vanilla JavaScript. Published at https://0mrcraft0.github.io/ using GitHub Pages.

## Pages

- `index.html` — home page: hero with a short offer, selected work (NEXUS, VELOCITY, TRAVELVERSE, CYBERBANK, FOODORA), about, expertise, how I work (process and formats), contact section with message form and direct contacts.
- `projects.html` — five case studies with jump links, context, role, stack, challenge, solution, key features, demo screenshots, and links to the live demo and source code.
- `404.html` — custom not-found page with links back to the home page, case studies and key sections. Uses root-absolute asset paths because GitHub Pages serves it for missing URLs at any depth, and is marked `noindex`.

## Local preview

Open `index.html` in a browser, or serve this directory using any static HTTP server. No build, package installation or backend is required. Google Fonts is optional; system sans-serif fallbacks are provided.

## Structure

- `index.html` — home page: content, semantic layout, metadata (Open Graph, Twitter, JSON-LD `Person`) and structured data.
- `projects.html` — case studies page with its own metadata, separate Open Graph cover (`og-projects.png`) and JSON-LD `ItemList` of `CreativeWork` entries.
- `404.html` — not-found page (theme and language aware, `noindex`).
- `styles.css` — responsive violet/red glass design, project screenshot previews on the home page, dark and light themes, form, process, case-study and 404 styles.
- `app.js` — translations (EN/RU), theme switching, mobile navigation, active section and active case highlighting, email copying, message form handling, reveal animations and subtle hero parallax.
- `assets/cases/*.webp` — 15 real screenshots of the live demos (1440×900): one cover and two gallery shots per case.
- `og-image.png` — 1200×630 social preview image for the home page.
- `og-projects.png` — 1200×630 social preview image for `projects.html`.
- `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest` — site icons and web app manifest generated from the same identity mark.
- `sitemap.xml`, `robots.txt` — indexing files for search engines.

Home-page project covers and the case studies show screenshots of the live demos. Each project links to its actual live demo and source repository. Other project repositories are not modified by this site.

## CV and screenshot viewer

- The home page links directly to each live demo. Case screenshots open in a keyboard-accessible dialog with zoom and Escape to close.
- The CV download follows the selected language. PDFs are in `assets/cv/` and editable HTML/CSS sources are in `resume/`. Update both PDFs after changing the sources.

## Theme and language

- **Theme**: dark by default, with a light theme. The choice is stored in `localStorage` under `ng-theme`; without a stored choice the site follows the system `prefers-color-scheme`. A tiny inline script in `<head>` applies the saved theme before the page paints, so there is no flash of the wrong theme.
- **Language**: Russian for Russian-language browsers on first visit, English otherwise. The header button switches languages. The choice is stored under `ng-lang`. Page `<title>`, meta description, Open Graph/Twitter tags, placeholders, `aria-label`s, image `alt` texts, `figcaption`s and the `<html lang>` attribute are updated along with the visible text.

## Case studies

Each case on `projects.html` is a single-column long-read card:

- a window-style cover strip with the project category and the real landing-page screenshot;
- a context line (`Concept project · 2026 · Frontend-only`), role, stack and type;
- **Challenge / Solution** blocks, **Key features** list, **Screens from the live demo** (two captioned screenshots);
- live demo and source code links. The chips at the top jump to a case and highlight the case currently in view.

## Contact form

The form is honest by design — it never claims a message was sent unless it really was.

- **Remote mode (current setup)**: the form's `data-endpoint` in `index.html` points to the Formspree form `https://formspree.io/f/mpprbwpo`. After client-side validation the form submits via `fetch` with `Accept: application/json`, shows a success notice only when the endpoint responds with a successful HTTP status, and shows an error notice with direct contacts (email, Telegram, anonymous bot) otherwise. The submission includes a hidden `_subject` line and a hidden `_gotcha` honeypot field for spam protection. The note under the button reads "Messages are sent through Formspree and go straight to my inbox — nothing is stored on this site."
- **Fallback mode**: if `data-endpoint` is empty or not a real `https://` URL, the form opens the visitor's mail app with a prefilled message to `titanik11990@gmail.com` and shows an explanatory notice. Nothing is stored or sent by the site itself in that mode.

Direct contact channels are always available: email, Telegram (`https://t.me/choto_schemtoO`), and an anonymous option through the Telegram bot (`https://t.me/Anonroll_bot?start=1500866593`) as a "Message anonymously" button in the contact section. The copy button uses the Clipboard API on HTTPS, with a manual-copy message if permission is unavailable.

## Accessibility

Keyboard navigation, a skip link, visible focus states, labelled navigation and landmarks (labels are translated), labelled theme and language buttons, descriptive `alt` texts for case screenshots, reduced-motion support and selectable text are preserved. Decorative project previews are hidden from assistive technology; interactive links have accessible names. Form fields have visible labels, and status messages are announced via a live region.

## Analytics

Analytics is connected with [GoatCounter](https://www.goatcounter.com/) (`https://mrcraft069.goatcounter.com`): a small async script in all three pages sends cookie-free pageview counts, and nothing is stored on this site. The dashboard lives at `https://mrcraft069.goatcounter.com/`. If the snippet ever changes, update it before `</body>` in `index.html`, `projects.html` and `404.html`.

For search engines:

- **Google Search Console**: add the `https://0mrcraft0.github.io/` property (URL-prefix), verify it (for example with the HTML tag in `<head>` of `index.html`, or a DNS/HTML file check provided by Google), then submit `https://0mrcraft0.github.io/sitemap.xml`.
- **Яндекс.Вебмастер**: add `https://0mrcraft0.github.io/`, confirm ownership with the meta tag or HTML file from Yandex, and add the same sitemap.

After a code snippet is added, bump the `?v=` query string on `styles.css` / `app.js` if those files change, commit and push to `main`.

## Deployment

Push to `main` to trigger `.github/workflows/deploy-pages.yml`. GitHub Pages must use GitHub Actions as its source. The workflow publishes the static site without a build step.

## Glass artwork

The hero artwork is a 3200 × 2720 lossless WebP. To regenerate it, run `npm ci --prefix tools` and `npm run render --prefix tools`. The site itself requires no build step.
