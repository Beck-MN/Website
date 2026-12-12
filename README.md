# beckchristensen.dev — Beck OS XP Edition

Personal portfolio website for Charles Beck Christensen — Software Engineer at Cluster Software, live audio engineer, and former KVSC 88.1 FM Music Director. Reimagined as an interactive **Windows XP Luna × 1980s Synth/CRT × Old Internet × Original Obsidian/Orchid Site** desktop built with vanilla HTML, CSS, and zero-dependency JavaScript.

## Highlights

- **Windows XP Luna Shell:** Interactive Start Menu, fixed taskbar with live system tray clock & window tabs, collapsible Explorer sidebar, Internet Explorer 6 chrome (working Back/Forward history, Refresh throbber, live Address Bar, dynamic hover Status Bar), and draggable floating windows.
- **3 Switchable Desktop Themes:** `Bliss '84` (XP Luna Blue × 80s twilight Outrun grid & hills × old-site `#151312` / `#d67fd6` orchid canvas), `Luna Daylight (2001)`, and `CRT Night Shift ('86)` — plus toggleable CRT phosphor scanlines and subtle Web Audio UI clicks.
- **Winamp 2.91 Classic Hi-Fi Deck:** Embedded audio player with green phosphor LCD, animated 12-bar spectrum analyzer, and 3 synthesized 80s Web Audio loops alongside KVSC Bandcamp and HxC links.
- **Interactive Retro Apps & Old-Web Details:** Working `C:\BECK\CMD.EXE` CRT shell, `Display Properties`, `Recycle Bin` Easter egg, `About Beck OS` (`winver`), local-storage Visitor Hit Counter & Guestbook, 88×31 web badges, scrolling marquee ticker, retro Webring, and Windows Picture & Fax Viewer `<dialog>` lightbox.
- **Original Site DNA:** Preserves the `#151312` obsidian & `#d67fd6` orchid palette, `Space Mono` + `Georgia` typography, *"Welcome in! :D"* greeting, upside-down smiley emblem, all 5 projects (including Monday Night Live CD 2025) with dual screenshots, and all 6 *"Life outside the terminal"* photos.

## Structure

```
/
  index.html        — Beck OS XP desktop, IE6 viewport, and floating window markup
  styles.css        — Luna Blue chrome, 80s Bliss/CRT themes, Winamp, and responsive styles
  app.js            — Window manager, Web Audio synth deck, CMD.EXE shell, guestbook, and lightbox
  assets/fonts/     — Self-hosted WOFF2 fonts (Space Mono, VT323, Silkscreen)
  pics/             — Project screenshots and personal photos
  docs/             — Resume PDF and LaTeX source (resume.tex)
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
