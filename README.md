# Interface Motion

English | [简体中文](README.zh-CN.md)

A reusable Agent Skill for consistent, restrained web interface animation. It helps coding agents build motion that feels responsive and continuous while preserving an application's existing visual design.

## What it covers

- Responsive timing tokens, monotonic spring-like settling, and press/hover feedback.
- Route entry, native dialog entry and exit, anchored disclosures, cards, and layout continuity.
- Discrete slider feedback, measured disclosures, toast, and optional staggered entrance and numeric effects.
- Reduced-motion behavior, keyboard focus, animation interruption, and review guidance.

The CSS and JavaScript references are dependency-free and opt-in. They are generic examples, not an application framework, design system theme, or production-grade component library. The reference implements dialog, panel, layout translation, range binding and CSS microinteractions; additional patterns are specified in the reference guide. No remote service, account information, external assets or credentials are required.

## Install for a coding agent

Copy the entire `interface-motion/` directory (not merely SKILL.md) into your agent platform's local skills directory. For tools that support repository-based installation, select that directory as the skill root. Consult your client's documented skill discovery method if the location differs. Then ask your agent:

> Use the interface-motion skill to add cohesive dialog, navigation and menu motion to the existing app without changing its theme or layout. Verify reduced-motion and keyboard behavior.

The agent reads SKILL.md and opens the referenced files as needed. Installing the skill supplies design and implementation instructions; it does not automatically modify an application.

## Run the example

Requires a modern browser with native dialog support and Python 3 for the example server.

```sh
python3 -m http.server 8000 --directory interface-motion/assets
```

Visit http://localhost:8000/demo.html. Test open/close, Escape, outside clicks, reverse items, and keyboard slider navigation. Switch the OS or devtools reduced-motion preference on and off. The demo has synthetic labels and local assets only.

## Use in a web app

1. Read `references/motion-spec.md` and inspect the host's existing conventions. Keep the app's typography, colors and other visual rules.
2. Import or copy the scoped CSS to your app. The root tokens use an `--im-` prefix; animation classes require explicit opt-in.
3. Adapt the native dialog and disclosure helpers to your framework lifecycle, and dispose of listeners when unmounting.
4. Use dedicated transform wrappers for FLIP and animated panels. Do not animate the same transform in multiple systems.
5. Where the host already has accessible primitives, keep them and adapt only the motion.
6. Run the checklist and test real desktop/mobile browsers, rapid interruption, focus, and reduced-motion changes.

The motion defaults are short: desktop pages enter at 160ms/6px, dialogs at 185ms with .986 scale, controls settle in 240ms. Touch-oriented responsive variants provide slightly longer entry; no gratuitous large movement.

## Files

| Path | Purpose |
|---|---|
| interface-motion/SKILL.md | Agent instructions |
| interface-motion/agents/openai.yaml | Optional agent UI metadata |
| interface-motion/references/motion-spec.md | Exact motion tokens and component patterns |
| interface-motion/references/review-checklist.md | Accessibility, interruption and visual QA |
| interface-motion/assets/motion.css | Opt-in CSS tokens and microinteractions |
| interface-motion/assets/motion.mjs | Native motion reference helpers |
| interface-motion/assets/demo.html | Synthetic interactive demo |
| interface-motion/assets/motion.test.mjs | Pure helper unit tests |

## Tests

Node.js 20+:

```sh
node --test interface-motion/assets/motion.test.mjs
```

Unit tests validate duration conversion, capped stagger, translation deltas and range normalization. They do not prove browser compatibility, accessible focus behavior, or animation smoothness. Use the checklist for browser-based QA.

## License

MIT. See [LICENSE](LICENSE).
