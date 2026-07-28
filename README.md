# Tanha Health Care

Demo landing page for a multi-specialty hospital in Dhaka, built to match a supplied
reference design. Single page, no backend — all content is static.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle into dist/
npm run preview  # serve the built bundle
```

## Stack

Vite 7 · React 19 · Tailwind v4 (`@tailwindcss/vite`) · `motion` for animation ·
`lucide-react` for icons. No TypeScript — this is a demo.

## Layout

```
src/
├─ App.jsx            composes the ten sections; measures the header and
│                     publishes --header-h so the hero can fill the viewport
├─ index.css          @theme design tokens, base layer, hero keyframes
├─ data/content.js    every string, image URL and contact detail
└─ components/          (listed in page order)
   ├─ TopBar  Navbar
   ├─ Hero  FeatureCards  WhoWeAre  Doctors  WhyChooseUs  Departments  Gallery
   ├─ Footer
   └─ ui/  Button · SectionHeading · CheckItem · Reveal · Logo · SocialIcons
```

Section order deliberately matches the nav — `#home · #services · #about · #doctors ·
#departments · #gallery` — so the scrollspy highlights links in the order they are
read. `WhyChooseUs` carries no nav link and sits between the two card grids to keep
the mint-panel / card-grid alternation. **Reordering sections means keeping that nav
correspondence intact.**

Each section supplies only its own *bottom* padding and butts flush against the next,
so a new section in the middle should follow the same `pb-14 lg:pb-20` convention
rather than adding top padding, which would double the gap.

**All copy lives in `src/data/content.js`.** Components hold no strings of their own,
so rebranding or reworking the copy never means opening a component.

### Three things worth knowing before editing

- **Base styles must stay inside `@layer base`** in `index.css`. Unlayered CSS
  outranks Tailwind's utilities layer, so an unlayered `h1–h4 { color }` rule would
  stop `text-white` working on the dark gallery and footer.
- **`Button` hardcodes `inline-flex`**, so passing `hidden` via `className` will not
  hide it. Wrap it in a container with the display utility instead.
- **The sticky header lives on `<header>` in `App.jsx`, not on `<nav>`.** A sticky
  element is confined to its parent's box, so `sticky` on the nav would pin it only
  within the ~141px header and then scroll away. The header sticks at
  `top: calc(-1 * var(--topbar-h))`, which slides the utility strip out of view and
  leaves the nav pinned. Below `lg` the top bar is `display:none`, so that measures
  0 and the header pins flush — no breakpoint-specific rule needed.

## Photography

Hotlinked from Unsplash with the source IDs in `content.js`, so the page needs a
network connection to render its images. To take it offline, download them into
`public/images/` and swap the `img()` helper at the top of `content.js` for local paths.

## Interaction

- **Hero** — full-viewport, three auto-advancing slides with line-mask reveals, a
  drifting aurora background, Ken Burns push-in, floating stat cards and a progress
  bar. Pauses on hover or focus; arrow keys step through it.
- **Feature cards, departments, gallery** — highlight follows the pointer and snaps
  back to the design's default when it leaves.
- **Doctors** — the specialty tabs filter the grid, crossfading between results.
- Every animation stands down under `prefers-reduced-motion`.

## Scope

Landing page only. The appointment buttons and nav links are anchors — there is no
booking flow, routing or CMS behind them.
