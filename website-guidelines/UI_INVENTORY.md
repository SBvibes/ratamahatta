# Hero UI Inventory

This inventory tracks approved and deferred UI elements for the Ratamahatta Archive hero. Implementation remains pending; this file is a planning source of truth only.

## 1. Loading Sequence

STATUS: APPROVED FOR PRODUCTION HERO INTEGRATION

- Purpose: show the artifact reconstruction process before the scene resolves.
- Narrative role: makes the visitor feel the MD2 asset is being decoded and reconstructed.
- Approved visible elements: PNG/WebP `LOADING` plaque, one compact current-status line, and one bottom progress bar.
- Approved implementation path: use the existing loading components and the isolated real-loader preview behavior as the reference for production integration.
- Approved asset note: `public/ui/loading-plaque.webp` is the visible plaque asset; `public/ui/loading-plaque-source.png` is retained as source/reference.
- Approved accessibility note: keep hidden accessible loading text in HTML because the visible label is baked into the plaque image.
- Approved progress model: progress represents artifact-reconstruction readiness, not byte-level network progress.
- Approved readiness milestones: model geometry, default skin, grass texture, animation frames, animation mixer/idle action, viewport preparation, grounding, controls target, and first render-ready frame.
- Approved LoadingManager note: use one shared `THREE.LoadingManager` for model and texture requests.
- Approved motion note: no fake production delay, no terminal log, no scanline overlay, no cinematic hold, no idle pulse, no replay lifecycle, and no trigger-ready lifecycle.
- Approved handoff: loading UI disappears immediately after the first render-ready frame is available.
- Debug note: `/loading-live-preview?debugDelay=1` remains development-only for inspecting visible stage spacing.
- Preservation note: existing isolated preview routes must remain available for future debugging: `/loading-preview`, `/loading-transition-preview`, and `/loading-live-preview`.
- Production status: integrated into the Phase 3A production hero baseline using the approved plaque, current-status line, bottom progress bar, shared LoadingManager, and readiness milestones.

## 2. Approved Hero Direction

STATUS: APPROVED DIRECTION FOR FIRST PRODUCTION PASS

```text
APPROVED HERO DIRECTION:
EDITORIAL ASYMMETRIC ARCHIVE VIEWER
```

- Derived from Concept A, but not a generic split-screen SaaS layout.
- The Three.js canvas covers the full hero.
- The copy overlays the dark left side of the continuous canvas.
- The large interactive model occupies the right side.
- The grass plane remains under the model and fades strongly into black negative space.
- A small drag-to-inspect hint sits near the bottom-right.
- A minimal scroll cue sits near the bottom-center.

Do not place the copy inside a large card, rounded panel, glassmorphism container, conventional 50/50 split-screen box, or dashboard grid.

## 3. Archive Classification Label

STATUS: APPROVED FOR FIRST PRODUCTION PASS

- Content: `ARCHIVE OBJECT: RATAMAHATTA`, `FORMAT: MD2`, `ERA: QUAKE-ERA COMMUNITY MODDING`.
- Placement: left edge overlay on the dark side of the full-screen canvas.
- Visual direction: sparse uppercase archive label, monospaced, restrained green/muted text.
- Interaction: static.

## 4. Main Headline

STATUS: APPROVED FOR FIRST PRODUCTION PASS

- Content: `RATAMAHATTA`.
- Placement: left overlay below the classification label.
- Visual direction: large, readable, industrial, not logo-like, not distressed enough to harm readability.
- Interaction: static heading.

## 5. Supporting Copy

STATUS: APPROVED FOR FIRST PRODUCTION PASS

```text
INTERACTIVE MD2 ARTIFACT STUDY

A legacy character model
reconstructed in the browser.
```

- Placement: left overlay below the title.
- Visual direction: compact factual copy, no invented biography or combat lore.
- Interaction: static.

## 6. Primary CTA

STATUS: APPROVED FOR FIRST PRODUCTION PASS

```text
[ INSPECT ARTIFACT ]
```

- Use one CTA only.
- Reject `[ BEGIN RECONSTRUCTION ]` because the loader has already reconstructed the artifact before the hero appears.
- Intended behavior: scroll or move focus toward the next artifact-inspection section once that section exists.
- Visual direction: compact archive command button, rectangular, keyboard focus visible.

## 7. Artifact Metadata Strip

STATUS: DEFERRED FROM FIRST PRODUCTION PASS

- Decision: do not add a dashboard-style metadata strip to the first hero implementation.
- Reason: the classification label on the left is sufficient for the hero.
- Future placement: reserve richer technical metadata for the later geometry-inspection section.

## 8. 3D Model Viewport

STATUS: APPROVED FOR FIRST PRODUCTION PASS

- Purpose: display the interactive Ratamahatta MD2 model as the primary visual subject.
- Rendering direction: direct Three.js, not React Three Fiber for the first production pass.
- Reason: the direct Three.js implementation is already proven by the stable prototype and live-loader preview.
- Content: model, default skin, idle animation, lighting, shadows, grass terrain, and constrained drag inspection.
- Placement: full-screen canvas with visual composition weighted toward the right side.
- First-pass exclusions: no cursor parallax, no auto-rotation, no scroll-driven camera choreography, no wireframe mode, no texture switching, no diagnostic panels, no custom shaders, no post-processing.

## 9. Ground Plane

STATUS: APPROVED FOR FIRST PRODUCTION PASS

- Preserve the current grass texture from the Three.js loader example context.
- Keep the model grounded on the terrain plane.
- Fade terrain strongly into the black background.
- Do not replace with a custom archive-floor texture yet.

## 10. Drag-To-Inspect Hint

STATUS: APPROVED FOR FIRST PRODUCTION PASS

- Content direction: small factual hint such as `DRAG TO INSPECT` or a touch-specific equivalent.
- Placement: bottom-right.
- Behavior: informational only; may dismiss after first interaction or timeout.
- Visual direction: subtle, low-opacity, no panel, no tutorial overlay.

## 11. Scroll Cue

STATUS: APPROVED FOR FIRST PRODUCTION PASS

- Placement: bottom-center.
- Visual direction: minimal and restrained; no large animated prompt.
- Reduced-motion behavior: static, no pulse.
- Open question: exact text/mark treatment remains to be finalized during implementation review.

## 12. Mobile Adaptation

STATUS: APPROVED FOR FIRST PRODUCTION PASS

- Preserve a real WebGL model where supported.
- Stack copy below or above the reduced-height viewport as needed.
- Disable cursor-only interactions.
- Preserve touch drag where practical.
- Provide readable static fallback if WebGL initialization fails.
- Prevent horizontal overflow.
- Prioritize model visibility and readable copy.

## 13. Reduced-Motion Adaptation

STATUS: APPROVED FOR FIRST PRODUCTION PASS

- Disable cursor-only motion enhancements.
- Do not add auto-rotation.
- Keep drag-to-inspect available because it is user-initiated.
- Loading handoff should remain immediate with no production delay.
- Open question: whether idle animation pauses on frame 0 or freezes after first render.

## 14. WebGL Failure Fallback

STATUS: APPROVED FOR FIRST PRODUCTION PASS

- Provide a readable static fallback if WebGL initialization fails.
- Keep the factual hero copy and primary CTA available.
- Do not present the fallback as a broken page.
- Open question: generated prototype screenshot versus dedicated fallback asset.

## 15. Deferred Enhancement Inventory

STATUS: DEFERRED UNTIL AFTER BASELINE HERO REVIEW

- Cursor parallax.
- Auto-rotation.
- Scroll-driven camera choreography.
- Wireframe toggle.
- Texture switching.
- Diagnostic panels.
- Navigation.
- Geometry-inspection controls.
- GSAP.
- Custom shaders.
- CRT overlays.
- Post-processing effects.

## 16. Phase 3A Baseline Implementation Notes

STATUS: IMPLEMENTED FOR BASELINE REVIEW

- Production files: `components/sections/HeroSection.tsx`, `components/sections/HeroSection.module.css`, `components/three/RatamahattaHeroScene.tsx`, `components/three/RatamahattaHeroScene.module.css`, and `components/three/ratamahattaSceneConstants.ts`.
- Scene ownership remains inside `RatamahattaHeroScene`: renderer, camera, scene, loaders, terrain, character rig, animation mixer, OrbitControls, render loop, fallback signaling, and cleanup.
- Hero ownership remains inside `HeroSection`: approved factual copy, one CTA, drag hint, scroll cue, fallback note, and responsive overlay layout.
- Baseline excludes deferred enhancements: navigation, diagnostic panels, texture switching, wireframe controls, cursor parallax, auto-rotation, custom shaders, GSAP, post-processing, and later sections.
