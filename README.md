# Neon Ghost portfolio

Personal portfolio, built with HTML, CSS and vanilla JavaScript. Published at https://0mrcraft0.github.io/ using GitHub Pages.

## Local preview

Open `index.html` in a browser, or serve this directory using any static HTTP server. No build, package installation or backend is required. Google Fonts is optional; system sans-serif fallbacks are provided.

## Structure

- `index.html`: content, semantic layout, metadata and structured data.
- `styles.css`: responsive violet/red glass design and illustrated project covers.
- `app.js`: mobile navigation, active navigation state and email copying.
- `favicon.svg`: portfolio identity.

Project covers are illustrative compositions, not screenshots. Each project links to its actual live demo and source repository. Other project repositories are not modified by this site.

## Contact

Telegram and email links open direct contact channels. There is no pretend form submission and no data collection. The copy button uses the Clipboard API on HTTPS, with a manual-copy message if permission is unavailable.

## Accessibility

Keyboard navigation, a skip link, visible focus states, labelled mobile navigation, reduced-motion support and selectable text are preserved. Decorative project previews are hidden from assistive technology; their links have accessible names.

## Deployment

Push to `main` to trigger `.github/workflows/deploy-pages.yml`. GitHub Pages must use GitHub Actions as its source. The workflow publishes the static site without a build step.
