# beckchristensen.dev

Personal portfolio website for Charles Beck Christensen — Software Engineer at Cluster Software, audio engineer, and former radio Music Director. Built with vanilla HTML and CSS, zero frameworks, and no build step.

## Stack

- HTML5 (semantic landmarks, native `<details>`, Popover API, native `<dialog>` lightbox)
- CSS3 (design tokens, grid, flexbox, `clamp()` fluid typography, WCAG-checked contrast)
- Space Mono via Google Fonts
- WebP-optimized media
- Netlify (deployment)

## Structure

```
/
  index.html        — portfolio markup and minimal dialog/menu behavior
  styles.css        — design tokens and responsive styles
  pics/             — optimized project screenshots and personal photos
  docs/             — resume PDF and the LaTeX source (resume.tex) it compiles from
  netlify.toml      — Netlify deployment config
```

## Updating the Resume PDF

Edit `docs/resume.tex` and recompile with Tectonic (or `pdflatex`/`xelatex`):

```bash
tectonic -o docs docs/resume.tex && mv docs/resume.pdf docs/Charles_Beck_Christensen_Resume.pdf
```

## Contact

Charles Beck Christensen — [beck.christensen@gmail.com](mailto:beck.christensen@gmail.com)

GitHub: [Beck-MN/Website](https://github.com/Beck-MN/Website)
