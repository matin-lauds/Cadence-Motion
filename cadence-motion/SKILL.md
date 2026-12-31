---
name: cadence-motion
description: Design, implement, or review cohesive interface animation and microinteraction behavior for existing web apps, including routes, navigation, modal dialogs, anchored menus, expanding cards, layout transitions, sliders, feedback, and reduced-motion accessibility.
license: Noncommercial use only. See LICENSE for terms and commercial permissions.
---

# Cadence Motion

## Workflow

1. Inspect the host app's existing transitions, interaction states, media queries, overlays, and motion tokens. Preserve its layout, typography, theme and visual identity. Use these defaults only where existing motion does not already establish a convention.
2. Read [motion specification](references/motion-spec.md) for exact values and component patterns. Identify enter, exit, active, settle and interruption states before editing.
3. Use [motion.css](assets/motion.css) for scoped opt-in tokens, press, route, card, and slider behavior. Use [motion.mjs](assets/motion.mjs) for native dialogs, anchored panels and FLIP. Adapt selectors and semantics to the host; do not blindly replace existing component libraries or drag behavior.
4. To run the [example](assets/demo.html), serve the `assets/` folder beside this file over local HTTP and open `/demo.html` so the ES module can load. In the host, bind controls after mount, call each binding's `destroy()` on unmount, and preserve keyboard navigation, focus return, accessible names and state.
5. Run `node --test assets/motion.test.mjs` from this skill directory when adapting the helpers. Verify actual interactions in the target browser using the [review checklist](references/review-checklist.md), including rapid input, viewport changes, keyboard only, reduced motion and performance.

## Principles

- Inherit the host's font families, weights and scale. To reproduce the [editorial demo](assets/demo.html), load [the local Tinos stylesheet](assets/fonts/tinos.css) before the motion CSS. Use Times New Roman, Skill Tinos and the [CJK serif fallbacks](references/motion-spec.md#typography). Keep these demo styles separate from reusable motion. Check for text reflow before measuring a layout transition.
- Immediate state feedback: press briefly, settle smoothly, avoid large bounce.
- Motion communicates a state change or spatial relationship; do not animate static content continuously.
- Use opacity and transform for most transitions, not broad `transition: all`. Animate measured height only for disclosure.
- Use bounded stagger for first entry only, not every render or data refresh.
- Set final state synchronously where practical; never require successful animation for functional state. Cancel or replace stale animations. Animate from the current visual state when interrupted.
- Disable spatial motion with `prefers-reduced-motion: reduce` and preserve functionality, visibility, focus and textual feedback.
- Match responsive timing and existing visual hierarchy; never introduce a new brand, dark theme or global styling unless requested.

For UI work, compare the rendered result with the [visual reference](references/preview.png). Keep the [font files and notices](assets/fonts/) together if reusing the sample styles.
