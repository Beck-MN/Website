# beckchristensen.dev

Personal portfolio website for Charles "Beck" Christensen — Software Engineer at Cluster Software, live audio engineer, and former radio Music Director. Built with vanilla HTML, CSS, and minimal progressive JavaScript — zero frameworks and no build step.

## Stack

- Semantic HTML5 (ARIA landmarks, Polaris-compliant tabs, Popover API mobile menu, native `<dialog>` lightbox)
- Self-hosted WOFF2 typography (`Bricolage Grotesque` + `Barlow`) with zero third-party font requests
- Responsive CSS Grid/Flexbox in an Ice Steel palette with WCAG AAA/AA contrast tokens and `prefers-reduced-motion` support
- WebP media and dedicated 1200x630 Open Graph preview card
- Netlify static hosting with security and immutable asset caching headers (`netlify.toml`)

## Structure

```
/
  index.html        — portfolio markup and lightweight tab, nav, and lightbox behavior
  styles.css        — Ice Steel design tokens and responsive layout
  assets/fonts/     — self-hosted WOFF2 font files
  pics/             — project screenshots, personal photos, and OG share card
  docs/             — resume PDF and LaTeX source (resume.tex)
  netlify.toml      — Netlify publish path and HTTP security/cache headers
```

## Updating the Resume PDF

Edit `docs/resume.tex` and recompile with Tectonic (or `pdflatex`/`xelatex`):

```bash
tectonic -o docs docs/resume.tex && mv docs/resume.pdf docs/Charles_Beck_Christensen_Resume.pdf
```

## Contact

Charles Beck Christensen — [beck.christensen@gmail.com](mailto:beck.christensen@gmail.com)

GitHub: [Beck-MN/Website](https://github.com/Beck-MN/Website)
