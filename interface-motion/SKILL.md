---
name: interface-motion
description: Design, implement, or review cohesive interface animation and microinteraction behavior for existing web apps, including routes, navigation, modal dialogs, anchored menus, expanding cards, layout transitions, sliders, feedback, and reduced-motion accessibility.
---

# Interface Motion

## Workflow

1. Inspect the host app's existing transitions, interaction states, media queries, overlays, and motion tokens. Preserve its layout, typography, theme and visual identity. Use these defaults only where existing motion does not already establish a convention.
2. Read [motion specification](references/motion-spec.md) for exact values and component patterns. Identify enter, exit, active, settle and interruption states before editing.
3. Use [motion.css](assets/motion.css) for scoped opt-in tokens, press, route, card, and slider behavior. Use [motion.mjs](assets/motion.mjs) for native dialogs, anchored panels and FLIP. Adapt selectors and semantics to the host; do not blindly replace existing component libraries or drag behavior.
4. Start with the synthetic [example](assets/demo.html) when a runnable baseline is needed. Use the host's accessible component primitives when available. For disclosure, menus and dialogs, preserve keyboard navigation, focus return, accessible names, and state.
5. Verify with [review checklist](references/review-checklist.md), including quick repeated input, viewport changes, keyboard only, reduced motion and performance. The included tests cover deterministic helpers, not browser behavior.

## Principles

- Immediate state feedback: press briefly, settle smoothly, avoid large bounce.
- Motion communicates a state change or spatial relationship; do not animate static content continuously.
- Use opacity and transform for most transitions, not broad `transition: all`. Animate measured height only for disclosure.
- Use bounded stagger for first entry only, not every render or data refresh.
- Set final state synchronously where practical; never require successful animation for functional state. Cancel or replace stale animations. Animate from the current visual state when interrupted.
- Disable spatial motion with `prefers-reduced-motion: reduce` and preserve functionality, visibility, focus and textual feedback.
- Match responsive timing and existing visual hierarchy; never introduce a new brand, dark theme or global styling unless requested.
