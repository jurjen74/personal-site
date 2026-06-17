# Jurjen Ladenius — Personal Website

A single-page personal site with a dark, "nerd-techy" theme (black-and-blue, after the Camaro).
Plain **HTML + CSS + JavaScript** — no framework, no build step, no external runtime dependencies.
Drop the folder on any static host and it works.

---

## Quick start

It's a static site, so just serve the folder:

```bash
cd website
python3 -m http.server 8765
# open http://localhost:8765/
```

Any static file server works (`npx serve`, nginx, Caddy, etc.). There is nothing to compile.

To stop the Python preview server later:

```bash
lsof -ti:8765 | xargs kill
```

---

## File structure

```
website/
├── index.html              # All page content (one file, section by section)
├── css/
│   └── style.css           # All styling + theme variables
├── js/
│   └── main.js             # Nav, scroll-reveal, hero typewriter, gallery lightbox
├── favicon.svg             # "JL" monogram tab icon
└── images/
    ├── hero-camaro-bw.jpg          # Hero background (B&W Camaro interior)
    ├── jurjen-portrait.jpg         # About section portrait
    ├── jurjen-ilonka-camaro.jpg    # Charity section photo
    ├── camaro.jpg                  # Black 'n Blue section photo
    ├── gallery/                    # Photography gallery (11 photos)
    │   ├── church-mountains.jpg    aerobatic-plane.jpg   hawk-jet.jpg
    │   ├── lotus.jpg               amsterdam-canal.webp  petten-poles.webp
    │   ├── village-dusk.webp       epcot-fireworks.jpg   epcot-monorail.jpg
    │   ├── ksc-rockets.jpg         dragon-ljubljana.jpg
    └── icons/                      # Monochrome brand/app glyphs (SVG)
```

The source profile the content was written from lives one level up: `../about-jurjen.md`.

---

## Page sections

In order, all inside `index.html`:

| # | Section            | id             |
|---|--------------------|----------------|
|   | Hero               | `#top`         |
| 01| Who am I           | `#about`       |
| 02| Work & stack       | `#work`        |
| 03| The homelab        | `#homelab`     |
| 04| Black 'n Blue      | `#camaro`      |
| 05| Through the lens   | `#photography` |
| 06| Driving for a smile| `#charity`     |
| 07| Off the clock      | `#interests`   |
| 08| Find me            | `#contact`     |

Sections with the `section--alt` class get a full-width darker background band; all
section content shares one centered column so headings/text line up down the whole page.

---

## Editing content

### Text
All copy is plain HTML in `index.html`. Find the section by its `id` and edit in place.

### Theme colors
Defined once as CSS variables at the top of `css/style.css` under `:root` — e.g.
`--accent` (electric blue), `--accent-2` (cyan), `--bg`, `--panel`, `--text`. Change them
there and the whole site updates.

### Hero typewriter
The rotating roles under the name are an array in `js/main.js` (`var roles = [...]`).

---

## Adding / replacing photos

Source photos are large (often 6000×4000, several MB). Resize before committing so the page
stays fast — the whole site is only ~3 MB. macOS has `sips` built in:

```bash
# Resize to max 2000px on the long edge, in place:
sips -Z 2000 images/gallery/my-new-photo.jpg
```

To add a gallery photo, copy + resize it into `images/gallery/`, then add a `<figure>` to the
`#photography` gallery in `index.html`:

```html
<figure class="gallery__item" data-cap="Caption shown on hover / in lightbox">
  <img src="images/gallery/my-new-photo.jpg" alt="Describe the photo" loading="lazy" />
</figure>
```

The masonry layout and lightbox (click to enlarge, ←/→/Esc) pick it up automatically — no JS
changes needed. Both `.jpg` and `.webp` work.

---

## Icons (important — how they work)

Homelab and contact icons are **monochrome silhouettes** rendered with CSS masking, so they
tint with the theme (muted grey, cyan on hover) instead of being full-colour logos.

Each icon element carries its file in a `--i` custom property:

```html
<span class="stack__icon" style="--i:url(../images/icons/proxmox.svg)"></span>
```

and `css/style.css` masks it:

```css
.stack__icon, .link__icon {
  background-color: var(--muted);
  -webkit-mask: var(--i) center / contain no-repeat;
          mask: var(--i) center / contain no-repeat;
}
```

### Two gotchas
1. **Path prefix `../`** — the `url()` inside `--i` is resolved by the browser **relative to
   the stylesheet** (`css/`), not the HTML. So icon paths must be written as
   `../images/icons/...`, not `images/icons/...`. (A plain path 404s as `css/images/icons/...`.)
2. **Glyphs only** — masking uses the SVG's *shape* (alpha), so the icon must be a transparent
   glyph. An SVG with a filled background rectangle/tile masks into a solid block. If a new
   icon shows up as a square/circle blob, it has a background — get the glyph-only version.

### Where the icons came from
- **Real logos:** [simple-icons](https://simpleicons.org) (CC0) — transparent single-path
  glyphs, ideal for masking. Fetched via
  `https://cdn.jsdelivr.net/npm/simple-icons/icons/<slug>.svg`.
- **Hand-drawn glyphs** (no public icon exists): `tautulli` (bar chart), `komga` (book),
  `homey` (house), `seerr` (magnifier), `camaro` (steering wheel). These are generic function
  glyphs, not the brands' real marks.

To add a new monochrome icon: drop a transparent-glyph SVG in `images/icons/`, then reference it
with `--i:url(../images/icons/<name>.svg)`.

---

## Deployment

Copy the `website/` contents to any static host:
- GitHub Pages, Netlify, Cloudflare Pages, S3, etc.
- A homelab nginx / Nginx Proxy Manager vhost.

All asset paths are **relative**, so the site works both at a domain root and inside a
subdirectory. The SVG favicon works in all current browsers (Chrome, Edge, Firefox,
Safari 16.4+).

---

## Credits

- Photography © Jurjen Ladenius (Sony A7III).
- Brand icons: [simple-icons](https://simpleicons.org) (CC0 1.0).
- Fonts: system font stacks (no web-font downloads) — UI sans + a monospace stack for accents.
