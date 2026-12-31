# Motion specification

This reusable motion vocabulary is independent of theme, fonts, color, branding and product data. Values are a portable baseline, not platform requirements.

## Typography

The reusable CSS and JavaScript leave typography to the host. Only [the demo](../assets/demo.html) defines `--demo-font` as `"Times New Roman", "Skill Tinos", "Noto Serif SC", "Source Han Serif SC", "Songti SC", serif`. It loads [fonts/tinos.css](../assets/fonts/tinos.css) before the motion CSS. The local Latin subset supplies regular and bold text when Times New Roman is unavailable. Keep both WOFF2 files and the [OFL license](../assets/fonts/OFL.txt) with the stylesheet. Chinese glyphs rely on installed fonts.

| Demo text | Size | Weight | Line height |
|---|---|---|---|
| Body, cards and controls | 1rem | 400 | 1.5 |
| Slider value | 1rem | 600 | 1.5 |
| Page title | 2–2.5rem | 700 | 1.2 |
| Section and dialog titles | 1.125rem | 700 | 1.2 |

The demo uses thin outlined icons, translucent white rows and a small elevated panel anchored to the Options button. The slider pairs a centered value with a blue progress track and white thumb. Choosing **Set level to High** updates the real input and calls `range.update()` before returning focus. These visual choices live in the demo HTML so that adopting the motion layer leaves existing themes intact.

Font substitution can change line breaks and invalidate a cached height or FLIP rectangle. Measure near the layout change. If the host loads fonts asynchronously, check the settled layout after `document.fonts.ready` and discard stale measurements. Keep controls usable while fonts load.

## Tokens

| Role | Desktop | Small screen (<=760px) | Coarse pointer tablet (761–1400px) |
|---|---:|---:|---:|
| Ease out | cubic-bezier(.23,1,.32,1) | cubic-bezier(.18,.79,.23,1) | cubic-bezier(.21,.78,.28,1) |
| Ease in | cubic-bezier(.32,0,.65,.75) | same | same |
| Instant | 95ms | same | same |
| Fast | 180ms | same | same |
| Base | 260ms | same | same |
| Control settle | 240ms | same | same |
| Page entry | 160ms / 6px | 185ms / 9px | 175ms / 8px |
| Dialog entry | 185ms / .986 scale | 230ms / .977 | 205ms / .982 |
| Dialog exit | 155ms / .991 scale | 185ms / .987 | 170ms / .989 |

Monotonic spring-like settling curve: `linear(0,.1443,.3849,.594,.7452,.8454,.9084,.9467,.9694,.9826,.9902,.9946,1)`. It is a sampled easing curve, not a physical spring simulation. Use the cubic ease-out fallback where CSS linear easing is unavailable.

## Patterns

| Interaction | Motion | Notes |
|---|---|---|
| Navigation content | Opacity .83 to 1, translate down-offset to zero, page token | Keep sidebar/header fixed. Full-shell transition 190ms, 6px, .997 scale; exit fade 140ms. |
| Dialog | Opacity .58 to 1 and scale; exit to 0 and slight shrink | Keep the native dialog and backdrop mounted until exit finishes; retain focus trap and return focus. Open and close separately, not an oversized bounce. |
| Anchored panel | 170ms enter, 120ms exit; 5px shift and .97 scale | Position independently from animation transform. Nested panel changes can cross-fade/shift 6px in 160ms. Use correct disclosure/menu semantics and Escape. |
| Card | 260ms ease-out for transform/shadow when interactive | Do not make static cards look clickable. Optional 1–2px lift on fine-pointer hover only, no layout shift. |
| Controls | Press .955 scale at 110ms; release at 240ms sampled settle | Keep keyboard focus ring and disabled semantics. Existing narrower controls may use .965 / 90ms. |
| Disclosure | Measured height, page duration + 60ms | Start at current visual height, measure destination after applying open state without animation, animate between heights, clear temporary inline height/overflow. Preserve semantic open state; do not measure hidden content repeatedly. |
| Layout continuity (FLIP) | First rect, mutate layout, last rect, invert delta, animate to zero (380ms, cubic-bezier(.2,.75,.25,1)) | Source-inspired single-axis transition; generic helper supports translation only, not resize morph. Use a dedicated wrapper so transforms do not conflict. Skip hidden/new/removed elements. |
| Discrete slider | 340ms cubic-bezier(.22,.72,.22,1); 180ms thumb feedback | Four stops 0–3 by default, real range input, accessible value text, immediate value changes. The fill and visual thumb follow the same progress; no event-driven fake delays. |
| Toast | 220ms ease-out, enter from 12px below; 180ms ease-in exit to 9px below | Announce actual result via status/live region; no focus theft. |
| Numeric feedback (optional) | 560ms cubic-bezier(.16,1,.3,1), 42ms stagger per changed digit | Clip each digit in its own slot; direction reflects increase/decrease. Screen readers receive final complete value immediately. Avoid on each slider input. |
| Initial screen reveal (optional) | 340–380ms, 8px; 45ms stagger; row 320ms, 5px | Cap total delay, only first mount or intentional major transition. Narrow route alternatives can use 280ms and 24–35ms stagger. |
| Multi-step sheet (optional) | 260–320ms, ease-out cubic-bezier(.22,1,.36,1) | A deliberate progress transition, not a default for every dialog. |

## Interruption and accessibility

Use one animation owner per element/property. Capture current computed opacity and transform before cancellation, then animate to the new destination. Cancel pending completion when state changes. If a user toggles reduced motion mid-transition, cancel and apply the current intended final state. Do not hide active focused content; if closing via Escape bring focus to the opener. Native dialogs retain modal semantics until closed. A panel of ordinary controls is a disclosure, not an ARIA menu; actual application menus need arrow-key handling. Do not force focus to the opener on pointer click outside if another valid target received focus.

For sliders, update the value and `aria-valuetext` immediately on input. Supply `bindRange` with one label per step, starting at the explicit minimum. A missing label or `step="any"` falls back to the numeric value. Call the binding's `update()` after programmatic changes. Keep visible focus, hit target, and keyboard arrow/Home/End behavior. Reduced motion suppresses unnecessary movement, but persistent progress and values remain visible.

## Implementation notes

CSS in this package is opt-in and intentionally leaves theme values to the host. JavaScript uses native Web Animations when available; otherwise it completes state immediately. A dedicated transform wrapper is required for the provided animation functions, since they own transform. Use runtime computed CSS values to honor responsive breakpoints; do not cache across breakpoint changes.
