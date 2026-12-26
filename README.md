![Folio Motion • Aimen Chebini](art/cover.svg)

# Folio Motion

A portfolio skill and React component library for presenting screenshots, videos and design work. Sections can grow beyond the viewport so visitors can read the last line before the next panel moves in.

## Try it

> Use Folio Motion to build a bilingual portfolio from my projects. Feature my latest video, include a comparison slider and keep the contact link visible on mobile.

## Install the skill

For local Codex with the default skills directory, clone into a new folder and open a new session.

```sh
git clone https://github.com/Aymen23s/folio-motion.git ~/.codex/skills/folio-motion
```

Request `$folio-motion`. Other skill clients can import the folder containing [SKILL.md](SKILL.md).

## Use the components directly

Copy [portfolio.jsx](assets/portfolio.jsx), [portfolio.css](assets/portfolio.css) and [motion.mjs](assets/motion.mjs) into the same folder in a React app. Import the stylesheet once. Supply your own images at the paths below.

```jsx
import { Compare } from './portfolio.jsx'
import './portfolio.css'

export default function Comparison() {
  return <div className="zp">
    <Compare before="/draft.webp" after="/finished.webp" label="Compare the two layouts" />
  </div>
}
```

See the [integration guide](references/integration.md) for the full deck and [design notes](references/DESIGN.md) for the visual reference. The package uses original component code and includes no third-party portfolio media.

Run `node --test tests/motion.test.mjs` with Node.js 20 or newer. Check keyboard navigation, reduced motion and mobile playback in your host app.

[MIT license](LICENSE) · [Aimen Chebini](https://aimenxyz.vercel.app/)

## Interactive preview (preview branch only)

The demo includes five interactive sections in English and French. All illustrations and three silent five-second MP4 loops are original sample work. It does not collect data, call an API, or change the existing component library’s normal use. Run locally with Node 22+ using `npm ci --ignore-scripts`, then `npm run dev`. Test with `npm test` and build with `npm run build`. The Vercel target is a static Vite preview. No environment variables are required.
