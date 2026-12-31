# Agency (Bootstrap-free TypeScript edition)

A static single-page agency theme based on [Start Bootstrap - Agency v7.0.12](https://startbootstrap.com/theme/agency), rebuilt without Bootstrap: custom CSS implements only the layout and components used by the page, and all interactions live in strict TypeScript modules.

## Getting started

```sh
npm install
npm run dev      # Vite dev server
npm run build    # typecheck + production bundle in dist/
npm run preview  # serve dist/
```

## Structure

- `index.html` — page markup and CDN links (Font Awesome 6.3, Google Fonts)
- `src/styles.css` — design tokens, grid, navbar, sections, portfolio modals, contact form
- `src/navbar.ts` — scroll shrink, mobile collapse, section scrollspy
- `src/modal.ts` — portfolio modal controller (backdrop, Escape, focus trap, scroll lock)
- `src/contact-form.ts` — local validation stub (no external form service)
- `src/main.ts` — entry point
- `assets/` — images and favicon, processed by Vite into `dist/assets/`

Font Awesome and Google Fonts are loaded from CDNs; everything else is local.
