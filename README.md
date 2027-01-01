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

- `index.html` — page markup with inline Font Awesome 6.3 SVG icons, hero preload, and sized/lazy-loaded images
- `src/styles.css` — self-hosted `@font-face` fonts, design tokens, grid, navbar, sections, portfolio modals, contact form
- `src/navbar.ts` — scroll shrink, mobile collapse, section scrollspy
- `src/modal.ts` — portfolio modal controller (backdrop, Escape, focus trap, scroll lock)
- `src/contact-form.ts` — local validation stub (no external form service)
- `src/footer.ts` — dynamic copyright year
- `src/main.ts` — entry point
- `assets/` — WebP images, SVG logos/icons, favicon, and latin-subset variable WOFF2 fonts (Montserrat, Roboto Slab), processed by Vite into hashed `dist/assets/`

No external runtime requests: icons are inline SVGs, fonts are self-hosted (OFL), and images are local WebP. Serve `/assets/*` with `Cache-Control: public, max-age=31536000, immutable` and Brotli/gzip compression.

## Browser regression tests

After installing dependencies, run `npx playwright install chromium` once.
Run `npm run test:browser` to build and test the production preview on port
4173 at desktop and mobile widths. The tests cover pointer and keyboard
opening, focus containment and restoration, URL fragments, and immediate dismissal.

[Navbar coordination](docs/navbar-coordination.md) is a separate proposal.
