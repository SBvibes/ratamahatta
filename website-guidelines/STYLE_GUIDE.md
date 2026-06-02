# RATAMAHATTA ARCHIVE Style Guide

## Narrative Foundation

`RATAMAHATTA ARCHIVE` is an interactive MD2 artifact study. The interface should feel like a recovered digital artifact being examined through a modern WebGL archive system.

Keep a clear distinction between:

- Factual asset context
- Technical implementation details
- Optional atmospheric flavor

## Global Design Rules

1. Every UI element must support the archive narrative.
2. Decorative effects must remain restrained.
3. Technical labels should be understandable and not falsely authoritative.
4. Large negative-space regions are intentional.
5. The model remains the primary visual subject.
6. Panels should be sparse and functional.
7. Avoid generic cyberpunk clichés.
8. Avoid generic SaaS patterns.
9. Avoid invented lore presented as historical fact.
10. Preserve a clear distinction between factual asset context, technical implementation details, and optional atmospheric flavor.

## Color Variables

```css
--color-background: #020402;
--color-panel-background: rgba(2, 8, 3, 0.72);
--color-primary-green: #8FBF52;
--color-dim-green: #4E7031;
--color-warning-red: #D43724;
--color-muted-text: #8E9687;
--color-border-green: rgba(143, 191, 82, 0.35);
```

## Typography Roles

- Headlines: condensed industrial sans-serif.
- Interface labels: monospaced uppercase with wide letter spacing.
- Body text: readable monospace or restrained sans-serif.
- Technical labels: concise and plain enough to understand without pretending to be a real historical terminal readout.
- Azeret Mono: industrial display labels and compact plaques.
- Share Tech Mono: archive UI labels, metadata, and technical status readouts.
- VT323: optional terminal-log accent only. Use sparingly.
- Avoid decorative sci-fi fonts that reduce readability.

## Border Patterns

Use thin rectangular borders and corner-line details. Avoid pill shapes, heavy outlines, rounded glass panels, and decorative frames with no function.

## Button Rules

Buttons should look like archive commands: rectangular, compact, uppercase, and clearly focused. Use warning red sparingly and only when it communicates meaningful status.

## Panel Rules

Panels should be sparse overlays with dark translucent backgrounds. Every panel must communicate archive status, model inspection, rendering state, or user action.

## Spacing Rules

Favor cinematic negative space around the model. Keep diagnostic UI dense but readable. Avoid filling every empty region with a panel.

## Effects Rules

Use restrained scanlines, subtle film grain, light vignette, minimal glow, and sparse flicker. Effects must communicate reconstruction, archive status, model inspection, legacy technology, rendering state, or user interaction.

## Motion Rules

Motion should feel controlled and diagnostic. Respect reduced-motion preferences and avoid required interactions that depend on motion alone.

## Loading Plaque Rules

- The minimal loading screen is visually approved for production integration.
- The PNG/WebP plaque asset is approved; use the approved transparent plaque image for visible rendering rather than recreating the irregular low-resolution metal treatment in CSS.
- The visible `LOADING` text is baked into the approved plaque image. Keep hidden accessible loading text in HTML.
- The compact status line beneath the plaque is approved.
- The bottom progress bar is approved.
- Keep loading states minimal and fast. The intended philosophy is five seconds or less, with no fake delay added for theatrical effect.
- The complete static loading-screen preview contains one centered plaque, one compact current-status line, and one bottom progress bar.
- The loading screen should feel direct and functional rather than cinematic.
- Fade lifecycle, idle pulse, replay lifecycle, and trigger-ready lifecycle were rejected as unnecessary for the static preview.
- Isolated real-loader integration is complete on `/loading-live-preview`. Production hero integration remains pending.
- Existing isolated preview routes must remain available for future debugging: `/loading-preview`, `/loading-transition-preview`, and `/loading-live-preview`.
- The live preview uses a shared `THREE.LoadingManager` and real readiness milestones rather than byte-level network progress.
- The progress bar represents artifact-reconstruction readiness, not raw download percentage.
- The loading UI disappears immediately after the first render-ready frame is available; do not add cinematic holds or fake delays.
- `debugDelay=1` is allowed only in development for inspecting visible loading stages.
- Preserve supplied screenshots and approved assets under the relevant `website-sections/inspo-images/` folder, and document whether each image is a reference or direct website asset.

## Responsive Rules

Desktop is the cinematic target. Mobile must provide readable content, stable layout, simplified interaction, and graceful WebGL fallback behavior.

## Accessibility Rules

All controls must be keyboard accessible, visibly focusable, and readable against dark backgrounds. Provide graceful failure states for WebGL and reduced-motion support.

## Changelog

- Initial style guide created from the product brief, design moodboard, and section specifications.
- Revised narrative from fictional mutation dossier to technically grounded MD2 artifact reconstruction. Added rules against invented lore presented as fact and emphasized the distinction between factual context, implementation details, and atmospheric flavor.
- Added minimal loading-plaque rules: pure CSS, real HTML text, restrained industrial styling, reduced-motion support, and preview-only status before real loading integration.
- Added Google font roles for Azeret Mono, Share Tech Mono, and VT323; applied Azeret Mono to the loading plaque label.
- Added loading-plaque motion lifecycle rules and preview-only status for enter, idle, exit, and reduced-motion behavior.
- Replaced CSS plaque recreation with the approved transparent plaque asset, documented the static loading-screen composition, and rejected unnecessary loading motion before real loader integration.
- Added isolated real Ratamahatta loader integration rules for shared LoadingManager usage, milestone readiness progress, render-ready removal, and development-only debug delay.
- Marked the minimal loading screen, PNG/WebP plaque, status line, bottom progress bar, and isolated real-loader integration as visually approved. Production hero integration remains pending.
- Added Phase 3A production hero baseline decisions: separate HeroSection/RatamahattaHeroScene ownership, direct Three.js canvas, editorial asymmetric copy overlay, right-weighted Ratamahatta staging, CSS terrain fade, constrained OrbitControls, immediate loading removal after first render-ready frame, mobile stacking, reduced-motion restraint, and readable WebGL fallback.
- Added Phase 3A refinement decisions: production progress bar is bottom-centered, the approved loading composition receives a restrained 1400ms minimum hold after real readiness, the hero heading uses a small documented optical left-edge correction, and hero copy reveals in a brief staged terminal-inspired sequence with reduced-motion users receiving immediate text.
- Replaced the first custom hero typewriter hook with an adapted local React Bits-inspired `TextType` component. The local version is one-shot only, omits GSAP, uses CSS Modules for cursor blinking, keeps the title reveal faster than supporting copy, and preserves hidden complete text for assistive technology.
