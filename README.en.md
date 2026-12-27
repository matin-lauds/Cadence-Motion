# Interface Motion

This library provides CSS transitions and native JavaScript helpers for dialogs, disclosure panels, list reordering, and range controls. Each component works with an existing visual theme and supports keyboard input, touch, and reduced motion.

[Demo source](interface-motion/assets/demo.html) · [CSS tokens](interface-motion/assets/motion.css) · [JavaScript helpers](interface-motion/assets/motion.mjs) · [Motion specification](interface-motion/references/motion-spec.md) · [Review checklist](interface-motion/references/review-checklist.md)

## Run the demo

Use a modern browser with native `<dialog>` support. Serve the ES module over HTTP. The following commands use Python 3. On Windows, substitute `py -3` for `python3`.

```sh
git clone https://github.com/matin-lauds/Cadence-Motion.git interface-motion
cd interface-motion
python3 -m http.server 8000 --bind 127.0.0.1 --directory interface-motion/assets
```

Open [the local demo](http://127.0.0.1:8000/demo.html). It uses local resources and requires no frontend dependencies.

| Action | What to check |
| --- | --- |
| Select **Open dialog**, then press Esc | Focus returns to the original control after the dialog closes. |
| Open **Options**, then choose an item, click outside or press Esc | The panel closes and its button becomes available again on reopening. |
| Press **Reverse items** repeatedly | Alpha, Beta and Gamma move to match their final DOM order. |
| Use arrow keys on **Level** | The label, progress and `aria-valuetext` stay in sync from Fast to Maximum. |

## Add motion to a disclosure

Serve this HTML alongside `motion.css` and `motion.mjs`. The trigger toggles the panel. Choosing **Compact** closes it and returns focus to **Options**.

```html
<link rel="stylesheet" href="./motion.css">
<button id="options" class="im-press" aria-controls="panel">Options</button>
<div id="panel" hidden inert>
  <button id="choose">Compact</button>
</div>
<script type="module">
  import { bindPanel } from './motion.mjs'
  const byId = id => document.getElementById(id)
  const panel = bindPanel(byId('options'), byId('panel'))
  byId('choose').onclick = () => panel.set(false, { restoreFocus: true })
</script>
```

This disclosure contains ordinary buttons. If your application already has an accessible menu or dialog component, keep its focus and keyboard behavior and reuse just the motion values.

## Choose a helper

| API | Integration notes |
| --- | --- |
| `bindDialog(dialog, opener, closeButton)` | Returns `open`, `close` and `destroy`. The native dialog handles modality while the binding coordinates closing and focus restoration. |
| `bindPanel(trigger, panel)` | `set(open, options)` synchronizes `aria-expanded`, `hidden` and `inert`. Use `restoreFocus` when closing after a selection. |
| `animateLayout(elements, mutate)` | Measures before and after the synchronous `mutate` callback and animates translation using FLIP. Width and height remain unchanged by the animation. Check DOM commit timing in asynchronous frameworks. |
| `bindRange(input, output, labels)` | Listens for `input`. Call `update()` after programmatic changes. Labels are indexed from the minimum value and suit unit-step integer ranges. |

Call `destroy()` on dialog, panel and slider bindings when unmounting. Use a dedicated wrapper for layout translations so hover and reorder animations do not compete for `transform`.

## Tune timing and verify behavior

Apply `.im-press`, `.im-card-motion` and `.im-page-enter` independently. Override root `--im-` variables as needed. Default page entry takes 160 ms over 6 px. Dialog entry takes 185 ms from scale 0.986, and controls use 240 ms. At widths up to 760 px, page entry uses 185 ms over 9 px and dialog entry takes 230 ms. Medium-width coarse-pointer devices have separate settings.

The [specification](interface-motion/references/motion-spec.md) also describes collapsible sections, notifications, staggered entry and changing numbers. The demo focuses on the four interactions above.

Run the pure-function tests from the repository root with Node.js 20 or newer.

```sh
node --test interface-motion/assets/motion.test.mjs
```

Tests cover duration parsing, bounded stagger delays, layout deltas and range normalization. In a browser, interrupt transitions and switch to reduced motion while a panel is moving. Verify the final state, keyboard focus and immediate availability of controls. Hidden content should stay outside the tab order.

## Use with a coding agent

Copy the inner [`interface-motion/`](interface-motion/) directory, including [`SKILL.md`](interface-motion/SKILL.md), `assets/` and `references/`, into the target project’s `.agents/skills/`. For user-wide installation, use `~/.agents/skills/`. Try this request in Codex.

> $interface-motion Preserve the existing theme. Add exit motion to dialogs and disclosures and check interruption, Esc, focus restoration and reduced motion.

## License

[MIT](LICENSE).
