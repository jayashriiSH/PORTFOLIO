# Jayashrii SH — Portfolio

A React portfolio site: bright sky-blue design language, momentum smooth scroll,
scroll-driven animation throughout, and a neural network you can actually train
in the browser.

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Stack

| Piece | What it does |
| --- | --- |
| React 19 + TypeScript + Vite | App shell and build |
| Tailwind CSS v4 | Styling, via `@tailwindcss/vite` |
| Motion | All scroll and entrance animation |
| Lenis | Momentum smooth scrolling |
| `src/lib/mlp.ts` | Hand-written MLP + backprop — no ML library |

## Assets you need to add

Drop these into `public/`. Each one has a graceful placeholder until it exists,
so the site runs fine without them.

| File | What it is |
| --- | --- |
| `portrait.png` | Hero photo, **background removed** (PNG with transparency). Portrait orientation, roughly 1200×1600, shot from about the waist up. This is the single biggest visual upgrade. |
| `about-photo.jpg` | Casual photo for the polaroid in the About section. 4:5 portrait crop. |
| `Jayashrii_SH_Resume.pdf` | Already in place — replace it whenever the résumé is updated. |

Background removal: [remove.bg](https://remove.bg) or Photoshop's
Select Subject both work well for `portrait.png`.

## Editing content

Everything readable on the page lives in **`src/data/content.ts`** — projects,
experience, skills, certifications, achievements, links. Change text there, not
in the components.

## Structure

```
src/
  App.tsx                   page composition
  data/content.ts           ← all site copy lives here
  lib/
    hooks.ts                smooth scroll, active section, reduced motion
    mlp.ts                  the neural network (forward pass + backprop)
  components/
    Hero.tsx                sky hero, portrait, headline
    Nav.tsx                 floating pill nav
    Work.tsx                sticky stacking project cards
    ProjectArt.tsx          generated per-project artwork (no images needed)
    Playground.tsx          live trainable neural network
    About.tsx               manifesto, stats, polaroid, toolkit
    Experience.tsx          timeline, achievements, certifications
    Contact.tsx             sky footer
    Clouds.tsx              drifting cloud layers
    Cursor.tsx              custom cursor
    Loader.tsx              intro curtain
```

## Notes

- Respects `prefers-reduced-motion`: smooth scroll, the custom cursor and
  looping animation all switch off.
- The custom cursor is disabled on touch devices.
- The playground trains a real 2 → h → h → 1 network with tanh hidden units,
  sigmoid output, binary cross-entropy and full-batch gradient descent.
