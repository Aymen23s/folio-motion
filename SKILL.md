---
name: folio-motion
description: Build, redesign, or review a portfolio with the Folio Motion components. Use for “Folio Motion skill”, “Folio Motion”, or explicit requests for the Folio Motion stacked portfolio with a taped video collage, perspective reel gallery, draggable comparisons, and animated project previews. Apply to the named project or section only.
---

# Folio Motion

Read [the design reference](references/DESIGN.md) for the eight sections, colors, font metrics, motion timing, and verification checklist. Use the measured desktop details as the visual target. Treat the mobile layout, easing between measurements and accessibility improvements as adaptations.

## Work with the project

1. Identify the requested surface and existing stack. For a review, report concrete gaps. For a build, inspect existing pages, assets, locale handling and editable content before implementing changes. Preserve working navigation, admin access, data sources and public links. Follow the requested preview or delivery scope.
2. Map real content to introduction, reel gallery, paired comparisons, flagship case study, secondary projects, experience, tools and contact. Keep the most relevant work near the top. Drop absent sections and their navigation buttons together. For a single requested component, use only its dependencies.
3. Use the owner's portrait, name, project screenshots, clips and public contact choices. Never transfer the reference author's identity, claims, portfolio work or customer details. If no portrait exists, compose the collage around original product imagery. Keep mockups recognizable as previews. Do not imply live backend functionality.
4. Keep existing languages. Translate control labels, dates, alt text and captions consistently. In RTL, use logical positioning and verify swipe direction and focus order. Keep the comparison's image clipping in sync with its range direction.
5. Reuse the starter files below when compatible, adapting their content and CSS to the project. Implement remaining sections with the measurements in the design reference. Apply the typefaces through the project's font loader. Preserve a single readable heading when splitting animated letters.
6. Check the result on desktop and phone widths, with keyboard-only and reduced motion. Check final lines in tall panels, page overflow, focus, video pause/mute, touch drags, clipboard fallback and language changes. Run project checks and a build when possible. Report what was tested and any missing assets or unverified behavior.

## Starter files

- [React components](assets/portfolio.jsx) supply the deck, hero collage, carousel, image comparison, project card and ticker. Copy to the app's component folder. They use React and browser APIs. Import [the scoped CSS](assets/portfolio.css) once from the application's global style entry. Use the starter as a component library, then build the page around the owner's content.
- [Integration guide](references/integration.md) covers required props, state and additional sections. Replace localized strings at the call site. Keep the deck in normal document flow with no scrolling ancestor. For a different framework port the behavior and styles without adding React.
- [Motion utilities](assets/motion.mjs) supply panel geometry, visibility, drag thresholds and perspective math. Place them beside the components. Keep enhancements optional, make content visible without animation and provide a way to pause continuous motion.
