# Cadence Motion

Use this Agent Skill to add motion to dialogs, disclosure panels, list reordering and sliders without replacing your theme. The CSS and JavaScript examples keep final state, keyboard focus and reduced-motion behavior in sync.

[Skill instructions](cadence-motion/SKILL.md) · [Visual reference](#visual-reference) · [Noncommercial license](#license)

## Install the skill

From the target project, use the [Skills CLI](https://github.com/vercel-labs/skills) with Node.js 22.20 or newer. Choose your agent when prompted.

```sh
npx skills add matin-lauds/Cadence-Motion --skill cadence-motion
```

For a specific agent, append `-a codex` or `-a claude-code`. To install manually, copy the whole [`cadence-motion/`](cadence-motion/) folder. Check for `.agents/skills/cadence-motion/SKILL.md` in Codex or `.claude/skills/cadence-motion/SKILL.md` in Claude Code. Other [compatible agents](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) may use a different directory. If upgrading from a differently named copy, disable it after verifying the new installation to avoid duplicate matches.

The sample runs independently of your application. If your assistant can read local files but has no skill installer, ask it to read [SKILL.md](cadence-motion/SKILL.md) and follow the linked references for your task.

## Try it

In Codex, try the following prompt. In Claude Code, start it with `/cadence-motion` instead.

> $cadence-motion Add exit motion to our dialog and options panel. Test quick reopen, Esc and switching to reduced motion during the transition. Keep the current components.

Check that interrupted transitions settle in the requested state, hidden controls leave the tab order and focus returns to the right place.

## Visual reference

![Cadence Motion controls for dialogs, disclosure panels, list reordering and a stepped slider](cadence-motion/references/preview.png)

The image shows the **High** setting. [Run the demo](#run-the-demo) to see transitions, interruptions and keyboard behavior.

### Typography

The demo sets `--demo-font` with a 1rem body, 1.125rem section headings and a 2–2.5rem title. The reusable motion helpers inherit the host font. Measure layout after fonts load. The font stack is `"Times New Roman", "Skill Tinos", "Noto Serif SC", "Source Han Serif SC", "Songti SC", serif`.

The [local stylesheet](cadence-motion/assets/fonts/tinos.css) maps the bundled Latin Tinos Regular to 400 and Bold to 600–700. Keep the `fonts/` directory intact. Other families use the fonts available on the device.

## Demo files and guides

[Demo source](cadence-motion/assets/demo.html) · [CSS tokens](cadence-motion/assets/motion.css) · [JavaScript helpers](cadence-motion/assets/motion.mjs) · [Motion specification](cadence-motion/references/motion-spec.md) · [Review checklist](cadence-motion/references/review-checklist.md)

## Run the demo

Use a modern browser with native `<dialog>` support. Serve the ES module over HTTP. The following commands use Python 3. On Windows, substitute `py -3` for `python3`.

```sh
git clone https://github.com/matin-lauds/Cadence-Motion.git
cd Cadence-Motion
python3 -m http.server 8000 --bind 127.0.0.1 --directory cadence-motion/assets
```

Open [the local demo](http://127.0.0.1:8000/demo.html). It uses local resources and requires no frontend dependencies.

| Action | What to check |
| --- | --- |
| Select **Open dialog**, then press Esc | Focus returns to the original control after the dialog closes. |
| Open **Options**, then choose **Set level to High**, click outside or press Esc | The panel closes and its button becomes available again on reopening. |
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
| `bindRange(input, output, labels)` | Listens for `input`. Call `update()` after programmatic changes. Labels are indexed by the number of steps above the minimum. Numeric steps can be fractional. Continuous input falls back to its value. |

Call `destroy()` on dialog, panel and slider bindings when unmounting. Use a dedicated wrapper for layout translations so hover and reorder animations do not compete for `transform`.

## Tune timing and verify behavior

Apply `.im-press`, `.im-card-motion` and `.im-page-enter` independently. Override root `--im-` variables as needed. Default page entry takes 160 ms over 6 px. Dialog entry takes 185 ms from scale 0.986, and controls use 240 ms. At widths up to 760 px, page entry uses 185 ms over 9 px and dialog entry takes 230 ms. Medium-width coarse-pointer devices have separate settings.

The [specification](cadence-motion/references/motion-spec.md) also describes collapsible sections, notifications, staggered entry and changing numbers. The demo focuses on the four interactions above.

Run the helper tests from the repository root with Node.js 20 or newer.

```sh
node --test cadence-motion/assets/motion.test.mjs
```

Tests cover duration parsing, bounded stagger delays, layout deltas, stepped labels, range normalization and teardown. In a browser, interrupt transitions and switch to reduced motion while a panel is moving. Verify the final state, keyboard focus and immediate availability of controls. Hidden content should stay outside the tab order.

## GitHub Packages

For projects that use npm, [configure GitHub Packages authentication](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#authenticating-to-github-packages) with `read:packages`. Add this scope to your project’s `.npmrc` and keep credentials in your user configuration.

~~~ini
@matin-lauds:registry=https://npm.pkg.github.com
~~~

~~~sh
npm install @matin-lauds/cadence-motion
~~~

To install the skill manually, copy `node_modules/@matin-lauds/cadence-motion/cadence-motion/` into your agent’s skills directory. You can also [download a release ZIP](https://github.com/matin-lauds/Cadence-Motion/releases) without registry credentials.

## License

[Noncommercial License 1.0](LICENSE) · Copyright © 2026 Amireux ([@matin-lauds](https://github.com/matin-lauds)).

You may install, use, adapt and share this version for noncommercial purposes under the license. **Commercial use requires prior written permission.** Contact [@matin-lauds](https://github.com/matin-lauds) with the intended use, distribution and duration. Earlier versions retain their original terms.

The bundled [Tinos](https://fontsource.org/fonts/tinos) files from `@fontsource/tinos` 6.0.2 retain their separate [SIL Open Font License 1.1](cadence-motion/assets/fonts/OFL.txt).
