# Hero UI Inventory

## 1. Loading Sequence

STATUS: REAL RATAMAHATTA LOADER INTEGRATION IMPLEMENTED ON ISOLATED PREVIEW ROUTE — AWAITING VISUAL REVIEW

- Purpose: show the artifact reconstruction process before the scene resolves.
- Narrative role: makes the visitor feel the MD2 asset is being decoded and reconstructed.
- Information displayed: live preview displays the approved `LOADING` plaque image, one current-status line, and one bottom progress bar while actual Ratamahatta assets load. The model-only scene appears after render readiness.
- Interaction behavior: passive production-like loading state; must not trap keyboard focus. Development-control buttons remain only on `/loading-transition-preview`.
- Visual references needed: approved plaque asset, Quake II loading-screen composition reference, existing `generated-hero-reference.png`.
- Open design questions: Is the bottom progress bar close enough to the restrained Quake II reference, or should it be compressed further after visual review?
- Implementation note: isolated real-loader preview exists at `/loading-live-preview`; static controllable preview remains at `/loading-transition-preview`; standalone plaque preview remains at `/loading-preview`. Production hero integration remains pending.
- Asset note: CSS plaque recreation was replaced by `public/ui/loading-plaque.webp`; the PNG source is retained at `public/ui/loading-plaque-source.png`.
- Readiness note: progress represents artifact-reconstruction readiness, not byte-level network progress. Milestones include model geometry, default skin, grass texture, animation mixer, idle action, grounding, controls target, and first render-ready frame.
- LoadingManager note: the live route uses one shared `THREE.LoadingManager` to track requested URLs, completed URLs, item count, and failures.
- Motion note: unnecessary fade lifecycle, idle pulse, replay lifecycle, and trigger-ready lifecycle remain removed. The plaque appears immediately and disappears when the first render-ready frame is available.
- Debug note: `/loading-live-preview?debugDelay=1` enables a short development-only stage delay for inspection; default live route uses real readiness timing only.

## 2. Navigation Bar

STATUS: NOT APPROVED FOR IMPLEMENTATION

- Purpose: provide top-level archive navigation.
- Narrative role: frames the page as a reconstructed archive interface.
- Information displayed: project title, study subtitle, section links.
- Interaction behavior: smooth-scroll links, active section state, compact mobile menu.
- Visual references needed: existing hero reference; archive-terminal nav references to be researched.
- Open design questions: How visible should the nav be before scroll?

## 3. Archive Classification Label

STATUS: NOT APPROVED FOR IMPLEMENTATION

- Purpose: identify the artifact and context quickly.
- Narrative role: replaces fictional classification with factual asset status.
- Information displayed: `ARCHIVE OBJECT: RATAMAHATTA`, `FORMAT: MD2`, `ERA: QUAKE-ERA COMMUNITY MODDING`.
- Interaction behavior: static label group.
- Visual references needed: technical archive headers and terminal labels.
- Open design questions: Should this be above the headline or integrated into a status strip?

## 4. Main Headline

STATUS: NOT APPROVED FOR IMPLEMENTATION

- Purpose: establish the page identity.
- Narrative role: names the recovered artifact without invented biography.
- Information displayed: `RATAMAHATTA`.
- Interaction behavior: static.
- Visual references needed: condensed industrial headline references.
- Open design questions: How distressed should the type treatment be while staying readable?

## 5. Supporting Copy

STATUS: NOT APPROVED FOR IMPLEMENTATION

- Purpose: explain the study in one short pass.
- Narrative role: tells visitors they are examining a modern reconstruction of a legacy asset.
- Information displayed: `A legacy character model reconstructed as a modern browser experience.`
- Interaction behavior: static.
- Visual references needed: compact technical copy layouts.
- Open design questions: Should the copy include "Quake-era" in the visible hero or reserve that for the label?

## 6. Primary CTA

STATUS: NOT APPROVED FOR IMPLEMENTATION

- Purpose: begin the reconstruction flow.
- Narrative role: invites the visitor into the artifact examination.
- Information displayed: `[ BEGIN RECONSTRUCTION ]`.
- Interaction behavior: scroll or transition to the next hero/overview state.
- Visual references needed: terminal command-button references.
- Open design questions: Should it scroll to geometry or trigger an in-hero state?

## 7. Secondary CTA

STATUS: NOT APPROVED FOR IMPLEMENTATION

- Purpose: offer direct inspection.
- Narrative role: supports exploratory interaction.
- Information displayed: `[ INSPECT ARTIFACT ]`.
- Interaction behavior: scroll to geometry inspection or focus the model viewport.
- Visual references needed: secondary command treatment references.
- Open design questions: Should secondary CTA be lower contrast or outlined?

## 8. Artifact Status Panel

STATUS: NOT APPROVED FOR IMPLEMENTATION

- Purpose: show compact technical state.
- Narrative role: communicates asset reconstruction status.
- Information displayed: asset status, geometry stream, animation frames, render mode.
- Interaction behavior: mostly static in hero; may update after loading.
- Visual references needed: compact status-panel references.
- Open design questions: Should this sit near the model or near the copy?

## 9. 3D Model Viewport

STATUS: NOT APPROVED FOR IMPLEMENTATION

- Purpose: display the interactive Ratamahatta artifact.
- Narrative role: the model is the primary visual subject.
- Information displayed: model, texture, idle motion, rendering state implied through visual treatment.
- Interaction behavior: controlled drag inspection and subtle idle animation.
- Visual references needed: current prototype, generated hero reference, WebGL model-viewer references.
- Open design questions: How much rotation freedom should the production hero allow?

## 10. Ground Plane

STATUS: NOT APPROVED FOR IMPLEMENTATION

- Purpose: ground the model visually and connect to the original loader example.
- Narrative role: preserves the artifact's example-scene context while supporting depth and shadows.
- Information displayed: grass terrain beneath the model.
- Interaction behavior: none.
- Visual references needed: original Three.js loader screenshot.
- Open design questions: Should the grass be visible across the full viewport or fade aggressively into black?

## 11. Cursor-Parallax Behavior

STATUS: NOT APPROVED FOR IMPLEMENTATION

- Purpose: add subtle responsiveness without distracting from the model.
- Narrative role: makes the archive feel live and inspectable.
- Interaction behavior: small camera or UI response to pointer movement.
- Visual references needed: subtle 3D hero parallax references.
- Open design questions: Should parallax affect camera, panels, or both?

## 12. Scroll Cue

STATUS: NOT APPROVED FOR IMPLEMENTATION

- Purpose: signal that the archive continues below the hero.
- Narrative role: invites the visitor deeper into the reconstruction.
- Information displayed: short cue such as `SCROLL TO INSPECT`.
- Interaction behavior: subtle motion unless reduced motion is active.
- Visual references needed: restrained terminal scroll cue references.
- Open design questions: Should the cue be centered or aligned with copy?

## 13. CRT Overlay System

STATUS: NOT APPROVED FOR IMPLEMENTATION

- Purpose: apply atmospheric reconstruction texture.
- Narrative role: suggests legacy display/reconstruction without overwhelming the artifact.
- Effects included: scanlines, grain, vignette, restrained flicker.
- Performance considerations: effects must be cheap, optional, and reduced on low-power devices.
- Visual references needed: CRT overlay references and performance-friendly CSS examples.
- Open design questions: Should overlays be CSS-only at first?

## 14. Mobile Adaptation

STATUS: NOT APPROVED FOR IMPLEMENTATION

- Purpose: preserve the artifact experience on small screens.
- Narrative role: keep reconstruction clear even when interaction is simplified.
- Content priority: model/fallback, headline, classification label, primary CTA, status panel.
- Interaction changes: simpler drag, less parallax, reduced overlay effects.
- Performance changes: lower pixel ratio, fewer effects, simpler loading behavior.
- Open design questions: Should mobile show the model first or copy first?

# UI ELEMENT 02 — HERO EXPERIENCE

STATUS: NOT APPROVED FOR IMPLEMENTATION

## 1. Loading-Screen Handoff

### Purpose
Transition cleanly from the loading screen to the resolved hero scene without a visible seam, flash, or delay.

### Narrative Role
Marks the moment the artifact finishes reconstructing and becomes available for inspection. The visitor should feel the archive has opened, not that a loading bar has simply filled.

### Proposed Content
- Fade-out of the loading plaque, progress bar, and status line.
- The hero scene (viewport, labels, controls) is already mounted behind the loading UI and becomes visible on fade.
- No intermediate splash, logo animation, or cinematic transition.

### Desktop Placement
Full-viewport loading layer sits above the hero scene. Fade completes within 200-400ms.

### Mobile Placement
Same behavior. No additional transition elements.

### Visual Rules
- The loading UI disappears immediately when the first render-ready frame is available.
- No fade lifecycle, idle pulse, replay lifecycle, or trigger-ready lifecycle.
- No scanline overlay or CRT effect during transition.
- The hero scene must be fully initialized before the loading layer begins to fade.

### Interaction Rules
- Keyboard focus must not be trapped during the final frame of the loading state.
- No click-to-dismiss behavior.

### Accessibility Rules
- `role="status"` on loading container must announce completion.
- Visible focus must not appear on hidden loading elements during fade.
- Reduced-motion preference: instant reveal, no fade animation.

### Performance Considerations
- The fade is a cheap opacity transition on the loading overlay.
- The hero WebGL scene must be rendering stable frames before the loading UI starts to fade; do not trigger fade on asset-loaded callback alone.

### Open Questions
- Should the loading layer fade or cut? Fade is softer; cut reinforces the industrial framing. Recommend fade (200ms) for visual polish unless testing shows cut feels better.
- Should the three loading child components (plaque, status, progress bar) fade together or in sequence? Sequence risks feeling choreographed; recommend uniform fade.

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 2. Main 3D Viewport

### Purpose
Display the interactive Ratamahatta MD2 model as the primary visual subject of the hero section.

### Narrative Role
The artifact is the reason the archive exists. The viewport is the window into the reconstruction.

### Proposed Content
- Full WebGL renderer covering the hero viewport area.
- Scene background: near-black (#020402).
- Fog matching background color to soften terrain edges.
- Model, terrain, lighting, shadows, and idle animation as established by the stable prototype.
- Optional: restrained atmospheric effects (scanlines, grain, vignette) applied via CSS overlay.

### Desktop Placement
Occupies the right portion of the viewport (Concept A) or full viewport with interface overlaid (Concept C). Aspect ratio fills available space.

### Mobile Placement
Occupies top portion or full screen with stacked content below. Must account for reduced viewport height.

### Visual Rules
- Near-black background; no gradient or starfield behind the model.
- Renderer clamps pixel ratio (max 2 on desktop, 1.5 on mobile).
- Shadow maps enabled but capped at 1024x1024.
- No post-processing pipeline in the hero pass. Post-effects (if any) are CSS overlays only.

### Interaction Rules
- OrbitControls constrained to prevent disorienting angles.
- Direct manipulation of model view via drag (see Drag-to-Inspect Behavior).
- No zoom or pan in hero mode.

### Accessibility Rules
- Must render a static fallback image when WebGL is unavailable.
- Must not produce flashing or strobing output.
- Respects reduced-motion: idle animation pauses if `prefers-reduced-motion` is set.

### Performance Considerations
- Clamp pixel ratio aggressively on mobile.
- Disable shadow maps on low-powered devices if detectable.
- Budget: stable 60fps on mid-range desktop, 30fps on mobile.
- Monitor draw calls; the hero scene is intentionally minimal.

### Open Questions
- Should the viewport have a thin green border to distinguish it from the background, or should it blend into the black?
- Should the hero viewport re-use the stable prototype scene or create a new production scene?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 3. Model Placement

### Purpose
Position the Ratamahatta model within the hero viewport so it is immediately visible, well-composed, and naturally framed.

### Narrative Role
The model is the subject of study. Its placement communicates that the visitor is examining a recovered asset, not watching a cinematic intro.

### Proposed Content
- Model centered horizontally in the viewport region.
- Vertical position: feet planted on the ground plane, character filling roughly 50-60% of viewport height.
- Y-rotation: slight angle (approximately 0.24 rad + PI rad facing correction) so the character faces slightly off-center.
- No floating; model is always grounded on the terrain plane.

### Desktop Placement
Centered in the right viewport region (Concept A), centered in the full viewport (Concept B), or centered in the full viewport with interface rail (Concept C).

### Mobile Placement
Same relative positioning. The reduced viewport may show the character from mid-torso upward; the ground plane may fall below the fold.

### Visual Rules
- The model must not clip into the ground plane.
- Scale: 0.03 (matching the stable prototype).
- Ground clearance: 0.015 units above terrain surface.
- No scale animation on load.

### Interaction Rules
- Model position is static within the hero viewport; only the camera rotates around it via drag.
- Animation: the idle/stand clip plays continuously.

### Accessibility Rules
- Model placement must allow the character to be fully visible when `prefers-reduced-motion` pauses its idle animation.

### Performance Considerations
- The character mesh has relatively low polygon count (MD2 standard); vertex animation is the primary cost.
- No morph target animation beyond the loaded MD2 clips.

### Open Questions
- Should the model be centered in its viewport region or offset to one side for compositional tension?
- Should the idle animation reset to a default pose on reduced motion, or freeze in place?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 4. Ground Plane

### Purpose
Provide a visual floor that grounds the model and connects the production hero to the original Three.js loader example.

### Narrative Role
The terrain is the remaining trace of the original example scene. It reinforces the artifact context and prevents the model from floating in void.

### Proposed Content
- 14x14 unit plane.
- Grass texture (`grasslight-big.jpg`) with 9x9 repeat.
- Color-tinted green (#6f8f2e).
- Receives shadows.

### Desktop Placement
Spans beneath the model. Fades into the near-black background via scene fog (Fog density: 2.6 to 9 units).

### Mobile Placement
Same geometry. May be less visible on smaller screens where camera is closer to the character.

### Visual Rules
- The terrain must not extend to the full viewport width; fog naturally conceals its edges.
- No terrain grid, wireframe, or diagnostic overlay in hero mode.
- Plane geometry stays flat; no heightmap.

### Interaction Rules
- None. The terrain is a static visual element.

### Accessibility Rules
- No accessibility concerns; the terrain is purely visual and has no interactive function.

### Performance Considerations
- Single plane geometry. Negligible cost.
- Texture: 1024x1024 (or smaller if available), clamped to nearest-mipmap filtering within reasonable limits.

### Open Questions
- Should the grass texture be preserved exactly from the example, or replaced with a custom archive-floor texture?
- Should the terrain fade to black more aggressively to reduce visible repetition?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 5. Camera Framing

### Purpose
Establish the hero viewport camera position, angle, and constraints that present the model as an inspectable artifact.

### Narrative Role
The camera framing communicates the archive's controlled, deliberate viewing experience. The visitor is a researcher, not a player.

### Proposed Content
- PerspectiveCamera with FOV 40.
- Initial position: (0, 1.8, 4.8).
- Initial look-at target: (0, 0.75, 0) (centered on the model's vertical midpoint).
- Constrained azimuth: -0.38PI to +0.38PI.
- Constrained polar angle: 0.32PI to 0.58PI.

### Desktop Placement
Camera distance places the model at approximately 50-60% of viewport height.

### Mobile Placement
Camera may need to pull back or push in depending on aspect ratio. The prototype's FOV 40 may be too narrow on small screens; consider FOV 45-50 for mobile.

### Visual Rules
- Camera position is the initial hero vantage; it does not animate on load.
- No auto-rotation in hero mode.
- Scroll-driven camera movement is reserved for section transitions.

### Interaction Rules
- Camera orbits around the model target via drag.
- No zoom in hero mode (`controls.enableZoom = false`).
- No pan in hero mode (`controls.enablePan = false`).

### Accessibility Rules
- Camera constraints prevent disorienting angles.
- No forced camera movement without user input.

### Performance Considerations
- Camera position and FOV are set once and updated only on orbit or resize. Negligible cost.

### Open Questions
- Should the initial camera angle be slightly more dynamic (e.g., looking slightly downward) to emphasize the archival perspective?
- Should FOV be wider on mobile to compensate for smaller screen?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 6. Cursor Parallax

### Purpose
Add a subtle, responsive camera offset tied to pointer position, creating a sense that the archive viewport is alive.

### Narrative Role
Reinforces that the artifact exists in a 3D space the visitor can influence. The parallax is not the feature — the model is — but the parallax makes the window feel real.

### Proposed Content
- Small camera position offset based on cursor position relative to viewport center.
- Offset magnitude: subtle (0.1-0.3 units maximum displacement).
- Offset is applied only to the hero viewport camera, not to UI elements.

### Desktop Placement
Active across the hero viewport region.

### Mobile Placement
Disabled on mobile. Touch events map to drag-to-inspect instead.

### Visual Rules
- Parallax displacement must be subtle enough to be ignorable.
- No jarring snapping when the cursor enters or leaves the viewport.
- Smooth interpolation with a small lerp factor.

### Interaction Rules
- Active only while pointer is within the viewport bounds.
- Must not conflict with OrbitControls; parallax modifies camera position, not target.
- Disabled while the user is actively dragging.

### Accessibility Rules
- Respects `prefers-reduced-motion`: no parallax offset.
- Parallax must not cause motion sickness; keep displacement to less than 0.2 units.

### Performance Considerations
- Inexpensive. One lerp and one camera position update per frame.

### Open Questions
- Should parallax affect the camera position or the OrbitControls target? Target-based parallax can cause orbit drift; position-based is cleaner.
- Is parallax a must-have for the hero experience or a nice-to-have for the first implementation pass?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 7. Drag-to-Inspect Behavior

### Purpose
Allow the visitor to rotate their view around the artifact by dragging within the viewport.

### Narrative Role
The primary interaction mode for the hero. The visitor examines the model as they would a physical artifact, turning it to inspect all angles.

### Proposed Content
- Click-and-drag orbits the camera around the model target.
- Constrained azimuth and polar limits prevent showing the model from disorienting or broken angles.
- Momentum/inertia on release adds fluidity.

### Desktop Placement
Applies within the 3D viewport region. Drag area matches the viewport boundaries.

### Mobile Placement
Touch-drag replaces pointer-drag. Touch gestures must not trigger scroll while interacting with the viewport.

### Visual Rules
- Drag cursor (`cursor: grab` / `cursor: grabbing`) indicates interactivity.
- No visible rotation widget, orbit ring, or axis helper.
- No rotation snap or auto-return to default angle.

### Interaction Rules
- Single-finger drag only. No multi-finger gestures.
- Drag must be smooth and responsive (no input lag).
- Drag momentum: optional, light decay.
- No zoom via scroll-wheel within the hero viewport.

### Accessibility Rules
- Drag is not the only way to experience the hero; content and labels are visible without interaction.
- Keyboard alternative: left/right arrow keys can rotate the view incrementally.
- Touch targets must meet minimum size recommendations.

### Performance Considerations
- OrbitControls are already implemented and performant in the stable prototype.
- No additional performance cost beyond the existing orbit calculation.

### Open Questions
- Should arrow-key rotation be discrete steps (e.g., 15 degrees per press) or continuous?
- Should the hero support rapid-drag or limit the rotation speed?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 8. Archive Classification Label

### Purpose
Display the artifact's format, name, and era so the visitor immediately understands what they are looking at.

### Narrative Role
Replaces fictional classification with grounded factual context. Establishes the archive premise before the visitor reads any other copy.

### Proposed Content
```text
ARCHIVE OBJECT: RATAMAHATTA
FORMAT: MD2
ERA: QUAKE-ERA COMMUNITY MODDING
```

### Desktop Placement
Positioned near the top-left of the hero region, independent from the viewport. Or integrated into a compact status strip above or beside the model.

### Mobile Placement
Top of the content stack. Left-aligned. May be the first visible text after the viewport.

### Visual Rules
- Font: Share Tech Mono or Azeret Mono, uppercase, wide letter spacing (0.12-0.18em).
- Color: muted text (#8E9687) or dim green (#4E7031).
- Compact label group with green border accent.
- No icon, badge, or symbol beside the text.

### Interaction Rules
- Static. No interaction.
- No tooltip or hover state.

### Accessibility Rules
- Text must have sufficient contrast against the background (#020402).
- Font size: minimum 0.75rem on mobile, 0.875rem on desktop.

### Performance Considerations
- Static DOM. Negligible.

### Open Questions
- Should "COMMUNITY MODDING" be shortened to "MODDING ERA" or is the full phrase clear enough?
- Should this label be part of a combined status strip with the metadata, or remain a separate element?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 9. Main Title

### Purpose
Present the project and artifact name as the hero's dominant typographic statement.

### Narrative Role
Names the recovered artifact. This is the archive's title — not a logo, not a brand mark, but a specimen label.

### Proposed Content
```text
RATAMAHATTA
```

### Desktop Placement
Positioned left of the viewport (Concept A), centered below or above the model (Concept B), or within the interface rail (Concept C). Prominent but not overpowering the model.

### Mobile Placement
Below the viewport or below the classification label. Largest typographic element on the page after the viewport.

### Visual Rules
- Font: Azeret Mono or other condensed industrial sans-serif, uppercase.
- Size: large but not overwhelming (approximately 3-4rem on desktop, 2-2.5rem on mobile).
- Color: primary green (#8FBF52) or white/off-white with green accent.
- Wide letter spacing (0.08-0.12em).
- No glow, no text-shadow, no distress effect that harms readability.
- No logo mark, icon, or symbol beside the title.

### Interaction Rules
- Static. No interaction.
- Not a link.

### Accessibility Rules
- High contrast against dark background.
- Font size must be readable; avoid purely decorative sizing.
- Screen reader announces as heading level 1.

### Performance Considerations
- Static text. Negligible.

### Open Questions
- Should "RATAMAHATTA" have a subdued underline or border accent, or should it float without decoration?
- Should the title include the full project name "RATAMAHATTA ARCHIVE" or just "RATAMAHATTA"?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 10. Supporting Description

### Purpose
Explain what the archive does in one or two short lines.

### Narrative Role
Bridges the artifact label and the interactive experience. Tells the visitor they are looking at a modern reconstruction of a legacy asset.

### Proposed Content
```text
INTERACTIVE MD2 ARTIFACT STUDY

A legacy character model reconstructed
in the browser.
```

### Desktop Placement
Beneath the main title (left side in Concept A, centered in Concept B, in the interface rail in Concept C).

### Mobile Placement
Beneath the title in the stacked content flow.

### Visual Rules
- Font: readable monospace (Share Tech Mono) or restrained sans-serif.
- Size: 1-1.25rem on desktop, 0.875-1rem on mobile.
- Color: muted text (#8E9687) or dim green (#4E7031).
- Two lines maximum. Keep copy short.
- No icon, badge, or decorative element.

### Interaction Rules
- Static. No interaction.

### Accessibility Rules
- Contrast ratio must meet WCAG AA against the background.
- Font size must not fall below 1rem on desktop.

### Performance Considerations
- Static DOM. Negligible.

### Open Questions
- Should the word "Quake-era" appear in the hero description or be reserved for the classification label?
- Should the copy reference "Three.js" or keep the technology implied rather than stated in the hero?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 11. Artifact Metadata Strip

### Purpose
Display a compact row of technical metadata about the artifact's current state.

### Narrative Role
Reinforces the viewer-as-researcher framing. The metadata reads as live diagnostic information from the archive system.

### Proposed Content
```text
ASSET STATUS: LOADED
GEOMETRY STREAM: ACTIVE
ANIMATION FRAMES: INDEXED
RENDER MODE: TEXTURED
```

### Desktop Placement
Below or beside the model viewport. Could be a horizontal strip along the bottom of the viewport or a vertical column beside it.

### Mobile Placement
Compressed to a single row of abbreviated statuses, or placed below the viewport as a compact panel.

### Visual Rules
- Font: Share Tech Mono, uppercase, tight but readable letter spacing.
- Color: dim green (#4E7031) for labels, primary green (#8FBF52) for values.
- Thin green border around or between entries.
- Compact. Each status pair fits in a small cell.

### Interaction Rules
- Static. No interaction.
- Status values do not update during the hero stay (they are already in their loaded state).

### Accessibility Rules
- Each status pair must make sense when read sequentially by a screen reader.
- Color is not the only differentiator; status text must be distinct (e.g., "ACTIVE" vs "LOADED").

### Performance Considerations
- Static DOM. Negligible.

### Open Questions
- Is the metadata strip useful in the hero, or does it belong better in the Artifact Overview section that follows?
- Should the metadata update live if the visitor changes render modes later?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 12. Primary CTA

### Purpose
Invite the visitor to begin the guided reconstruction flow — typically by scrolling to the next section.

### Narrative Role
The primary action command. Frames the archive as something the visitor progresses through, not just a static page.

### Proposed Content
```text
[ BEGIN RECONSTRUCTION ]
```

### Desktop Placement
Below the supporting description (left side in Concept A, centered in Concept B, in the interface rail in Concept C).

### Mobile Placement
Below the stacked content. Prominent touch target.

### Visual Rules
- Bracket-wrapped command text: `[ BEGIN RECONSTRUCTION ]`.
- Font: monospace uppercase.
- Color: primary green (#8FBF52) on hover; dim green (#4E7031) at rest.
- Thin green border rectangle around the button.
- Compact padding; button height approximately 40-48px.
- No glow, no icon, no arrow symbol inside the button.

### Interaction Rules
- Click or tap triggers a smooth scroll to the next section (Artifact Overview).
- Keyboard: Enter or Space activates.
- Hover: color brightens, border remains thin.
- Focus: visible outline ring.

### Accessibility Rules
- Button must be keyboard accessible and visibly focusable.
- `aria-label` or visible text must describe the action.
- Touch target: minimum 44x44px.

### Performance Considerations
- Single DOM button + scroll behavior. Negligible.

### Open Questions
- Should "BEGIN RECONSTRUCTION" scroll to the Artifact Overview or trigger an in-hero state change?
- Should the bracket style `[ ... ]` be consistent across all archive commands?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 13. Secondary CTA

### Purpose
Offer the visitor an alternative action — skip the guided flow and inspect the artifact directly.

### Narrative Role
Provides a lower-commitment entry point for visitors who want to explore the model without a guided narrative.

### Proposed Content
```text
[ INSPECT ARTIFACT ]
```

### Desktop Placement
Beneath the primary CTA, or offset to the side. Visually subordinate to the primary action.

### Mobile Placement
Below the primary CTA in the stacked content.

### Visual Rules
- Same bracket style as the primary CTA: `[ INSPECT ARTIFACT ]`.
- Font: monospace uppercase.
- Color: muted text (#8E9687) at rest; dim green (#4E7031) on hover.
- No border, or a thinner/dashed border to distinguish from primary.
- Lower contrast than the primary CTA.

### Interaction Rules
- Click or tap focuses the viewport or scrolls to the model inspection section.
- Keyboard accessible.
- Must be toggleable or dismissable if it shifts the hero state.

### Accessibility Rules
- Must be distinguishable from primary CTA beyond color alone (e.g., thinner border, smaller size, or different position).
- Touch target: minimum 44x44px.

### Performance Considerations
- Single DOM element. Negligible.

### Open Questions
- Is "INSPECT ARTIFACT" distinct enough from "BEGIN RECONSTRUCTION" in purpose, or will visitors find the two actions confusingly similar?
- Should the secondary CTA be omitted from the first iteration to reduce decision friction?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 14. Interaction Hint

### Purpose
Briefly indicate that the model can be rotated by dragging.

### Narrative Role
Lowers the discovery barrier for the primary interaction (drag-to-inspect). Prevents the visitor from treating the viewport as a static image.

### Proposed Content
```text
DRAG TO INSPECT
```
or
```text
<< DRAG TO ROTATE >>
```

### Desktop Placement
Near the bottom edge of the viewport, or floating near the model. Subtle, low-opacity.

### Mobile Placement
Same approach. May read `SWIPE TO INSPECT` on touch devices.

### Visual Rules
- Font: Share Tech Mono, uppercase, small (0.7-0.8rem).
- Color: muted text (#8E9687) at approximately 50-60% opacity.
- No border, no background, no icon.
- Fades out after first interaction or after a short timeout (3-5 seconds).

### Interaction Rules
- No interaction target. Purely informational.
- Disappears after the visitor drags the viewport once.
- May auto-dismiss after a timeout.
- Must not reappear on re-entry to the hero section during the same session.

### Accessibility Rules
- The hint must not be the only way to discover the interaction.
- `aria-label` on the viewport can indicate the drag interaction for screen readers.

### Performance Considerations
- CSS opacity transition. Negligible.

### Open Questions
- Should the hint auto-dismiss on a timer, on first interaction, or both?
- Should the hint be omitted entirely in favor of a more obvious visual cue (e.g., a slow auto-rotation that stops on interaction)?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 15. Scroll Cue

### Purpose
Signal that the archive continues below the hero viewport and invite the visitor to scroll.

### Narrative Role
Guides the visitor through the linear archive experience without requiring a button press.

### Proposed Content
```text
SCROLL TO INSPECT
```
or
```text
SCROLL TO CONTINUE
```
or a minimal chevron or triangle indicator.

### Desktop Placement
Centered horizontally near the bottom of the hero viewport (approximately 40-60px from the bottom edge). Below all other hero content.

### Mobile Placement
Same position. Lower on screen.

### Visual Rules
- Font: Share Tech Mono, uppercase, small (0.65-0.75rem).
- Color: dim green (#4E7031) or muted text (#8E9687).
- Optional: a thin downward-arrow character or chevron below the text.
- Opacity: approximately 50-60%.
- Subtle fade-in on hero reveal (if not reduced motion).

### Interaction Rules
- Not interactive. No click/tap behavior.
- Fades out when the visitor scrolls past the hero boundary.
- May pulse gently (if not reduced motion) to suggest direction.

### Accessibility Rules
- `aria-hidden="true"` on decorative chevron.
- Screen readers hear the text if included; ensure it does not create a confusing announcement.
- Reduced motion: no pulse, static render.

### Performance Considerations
- CSS animation only. Negligible.

### Open Questions
- Should the scroll cue be text, a visual indicator (chevron/line), or both?
- Should the scroll cue be visible before the visitor has interacted with the viewport, or only after?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 16. Mobile Adaptation

### Purpose
Deliver a coherent hero experience on small screens where the desktop layout cannot fit side by side.

### Narrative Role
The archive must be accessible on any device without losing the artifact-reconstruction premise.

### Proposed Content
- Stacked layout: viewport (or fallback image) first, followed by classification, title, description, CTAs, and metadata.
- Content priority order: viewport > classification > title > description > CTAs > metadata strip > scroll cue.
- Interaction hint: `SWIPE TO INSPECT`.

### Desktop Placement
N/A

### Mobile Placement
- Viewport fills the top 50-60vh.
- Content stacked below, left-aligned, with generous spacing between groups.
- Scroll cue at the very bottom of the hero stack.

### Visual Rules
- Same color and typography as desktop.
- No layout shifts after loading.
- Font sizes scaled down proportionally (title: 2rem, body: 0.875rem).

### Interaction Rules
- Touch drag on viewport rotates the model.
- Pull-to-refresh disabled when touching the viewport.
- CTAs remain tappable with adequate touch targets.

### Accessibility Rules
- Touch targets minimum 44x44px.
- Content must be readable without zooming.
- No horizontal scroll.

### Performance Considerations
- Lower pixel ratio (max 1.5).
- Consider disabling shadow maps on mobile for performance.
- Move to fallback image if WebGL struggles.

### Open Questions
- Should the viewport auto-hide its orbit controls on mobile and rely on swipe-only?
- Should mobile show the model viewport at all, or switch to a static hero image with a "View 3D Model" button?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 17. Reduced-Motion Adaptation

### Purpose
Ensure visitors with motion sensitivity can use the hero without discomfort or confusion.

### Narrative Role
The archive respects all visitors. Motion is never required to understand or interact with the artifact.

### Proposed Content
- Idle model animation paused.
- Cursor parallax disabled.
- Scroll cue pulse disabled.
- Loading-screen-to-hero transition: instant reveal (no fade).
- Drag-to-inspect still works (motion is user-initiated).

### Desktop Placement
Same layout; only motion properties differ.

### Mobile Placement
Same rules.

### Visual Rules
- All motion-related CSS and JS responds to `prefers-reduced-motion: reduce`.
- No animation-related layout shifts.

### Interaction Rules
- Drag rotation remains active (the visitor initiates the motion).
- No auto-play, auto-rotate, or auto-animate behavior.
- Scroll cue is static.

### Accessibility Rules
- `prefers-reduced-motion` must be respected at the CSS and JS levels.
- No CSS `@keyframes` animation that violates the preference.
- GSAP scroll/camera choreography must check the preference before registering.

### Performance Considerations
- Reduced motion also means reduced GPU work for animations. Benefit is minor but welcome.

### Open Questions
- Should the idle animation pause on frame 0 (default pose) or freeze at its current frame?
- Should the reduced-motion hero skip the loading-screen fade entirely (instant cut)?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION

## 18. WebGL Failure Fallback

### Purpose
Present a readable, visually coherent fallback when WebGL is unavailable or the 3D scene fails to load.

### Narrative Role
The archive is still accessible even when the artifact cannot be rendered interactively. The fallback is not an error page — it is a different mode of viewing.

### Proposed Content
- Static hero image of the Ratamahatta model (generated from the prototype or a pre-rendered screenshot).
- All text content (classification, title, description, CTAs, metadata) remains visible and functional.
- No 3D viewport, no drag interaction, no scroll cue.
- Fallback message if appropriate: `3D VIEWPORT UNAVAILABLE — STATIC ARCHIVE DISPLAYED`.

### Desktop Placement
The static image occupies the same layout region the viewport would have occupied.

### Mobile Placement
Same approach.

### Visual Rules
- Fallback image should match the aesthetic (dark background, model visible, green accent).
- Image must not be confused with an interactive viewport (no grab cursor).
- The fallback state should still feel like the archive, not a broken page.

### Interaction Rules
- No drag or viewport interaction.
- Primary and secondary CTAs still work.
- No parallax.

### Accessibility Rules
- Fallback image must have `alt` text describing the Ratamahatta model.
- The `3D VIEWPORT UNAVAILABLE` message, if used, must not sound alarming.
- Full keyboard navigation through remaining content.

### Performance Considerations
- Single static image instead of a WebGL renderer. Faster load.
- No GPU requirement.

### Open Questions
- Should the fallback image be a generated screenshot of the prototype, or should a dedicated fallback asset be prepared?
- Should the fallback state suggest retrying or checking browser compatibility?

### Approval Status
STATUS: NOT APPROVED FOR IMPLEMENTATION
