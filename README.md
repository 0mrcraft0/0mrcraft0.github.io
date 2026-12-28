# Neon Ghost portfolio

Personal portfolio, built with HTML, CSS and vanilla JavaScript. Published at https://0mrcraft0.github.io/ using GitHub Pages.

## Pages

- `index.html` — home page: hero, selected work (NEXUS, VELOCITY, TRAVELVERSE, CYBERBANK, FOODORA), about, expertise, contact section with message form and direct contacts.
- `projects.html` — five case studies (`#nexus`, `#velocity`, `#travel`, `#cyber`, `#food`): challenge, role, stack, solution, link to the live demo and source code on GitHub.

## Local preview

Open `index.html` in a browser, or serve this directory using any static HTTP server. No build, package installation or backend is required. Google Fonts is optional; system sans-serif fallbacks are provided.

## Structure

- `index.html` — home page: content, semantic layout, metadata (Open Graph, Twitter, JSON-LD) and structured data.
- `projects.html` — case studies page with its own metadata and structured data.
- `styles.css` — responsive violet/red glass design, illustrated project covers, dark and light themes, form and case-study styles.
- `app.js` — translations (EN/RU), theme switching, mobile navigation, active section highlighting, email copying, message form handling, reveal animations and subtle hero parallax.
- `og-image.png` — 1200×630 social preview image referenced by `og:image` / `twitter:image`.
- `favicon.svg` — portfolio identity.
- `sitemap.xml`, `robots.txt` — indexing files for search engines.

Project covers are illustrative compositions, not screenshots. Each project links to its actual live demo and source repository. Other project repositories are not modified by this site.

## Theme and language

- **Theme**: dark by default, with a light theme. The choice is stored in `localStorage` under `ng-theme`; without a stored choice the site follows the system `prefers-color-scheme`. A tiny inline script in `<head>` applies the saved theme before the page paints, so there is no flash of the wrong theme.
- **Language**: English by default, switchable to Russian with the header button. The choice is stored under `ng-lang`. Page `<title>`, meta description, Open Graph/Twitter tags, placeholders, `aria-label`s and the `<html lang>` attribute are updated along with the visible text.

## Contact form

The form is honest by design — it never claims a message was sent unless it really was.

- **Remote mode (current setup)**: the form's `data-endpoint` in `index.html` points to the Formspree form `https://formspree.io/f/mpprbwpo`. After client-side validation the form submits via `fetch` with `Accept: application/json`, shows a success notice only when the endpoint responds with a successful HTTP status, and shows an error notice with direct contacts (email, Telegram, anonymous bot) otherwise. The submission includes a hidden `_subject` line and a hidden `_gotcha` honeypot field for spam protection. The note under the button reads "Messages are sent through Formspree and go straight to my inbox — nothing is stored on this site."
- **Fallback mode**: if `data-endpoint` is empty or not a real `https://` URL, the form opens the visitor's mail app with a prefilled message to `titanik11990@gmail.com` and shows an explanatory notice. Nothing is stored or sent by the site itself in that mode.

Direct contact channels are always available: email, Telegram (`https://t.me/choto_schemto0`), and an anonymous option through the Telegram bot (`https://t.me/Anonroll_bot?start=1500866593`) as a "Message anonymously" button in the contact section. The copy button uses the Clipboard API on HTTPS, with a manual-copy message if permission is unavailable.

## Accessibility

Keyboard navigation, a skip link, visible focus states, labelled mobile navigation, labelled theme and language buttons, reduced-motion support and selectable text are preserved. Decorative project previews are hidden from assistive technology; interactive links have accessible names. Form fields have visible labels, and status messages are announced via a live region.

## Deployment

Push to `main` to trigger `.github/workflows/deploy-pages.yml`. GitHub Pages must use GitHub Actions as its source. The workflow publishes the static site without a build step.
