# Review checklist

- [ ] Existing theme, spacing, component visual styles and navigation hierarchy are unchanged.
- [ ] Timing/easing and direction are consistent for equivalent actions.
- [ ] Press feedback occurs immediately; repeated click/tap does not leave stale hidden/open states.
- [ ] Native dialog opens with a meaningful accessible name; keyboard Tab remains within it; Escape respects exit motion; close returns focus; backdrop and modal content leave together.
- [ ] Anchored panel has an accessible trigger and expanded state. Outside interaction closes it without stealing focus, and Escape returns focus.
- [ ] Only interactive elements lift or scale. Hover effects require suitable pointer capability. No horizontal layout shift or text blur during hover.
- [ ] Layout transitions use stable keys and dedicated wrappers; no forced synchronous layout loops in per-frame callbacks.
- [ ] Slider responds to pointer, touch, arrows, Home/End; value and visible selection stay synchronized; label and focus remain visible.
- [ ] OS reduced-motion preference before interaction and changed during interaction: functionality, end state, focus, and text still work; decorative animation stops.
- [ ] Check small touch screens, tablet, desktop, browser zoom and long content. Animation never causes clipped forms or unreachable buttons.
- [ ] Check first entry vs data refresh, loading vs actual success, and failed action. Do not delay actions to display artificial progress.
- [ ] Test real browsers including engines used by the host. Unit tests cover pure helpers and simulated range and disclosure bindings. Check native modal behavior, CSS, focus and animation timing in the browser.
