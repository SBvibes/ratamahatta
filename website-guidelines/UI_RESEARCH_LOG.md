# UI Research Log

This document tracks visual references, interaction references, component libraries, implementation ideas, and decisions.

Each UI element must be researched and approved individually before implementation.

## Entry Template

### UI Element

### Goal

### Narrative Role

### Reference URLs

### Screenshot Paths

### Useful Libraries or Components

### Useful Code Patterns

### What to Borrow

### What to Avoid

### Final Decision

### Approval Status

## Entry 01 — Minimal Loading Plaque

### UI Element

Loading Sequence

### Goal

Create a standalone preview of one compact centered loading plaque before integrating any real asset-loading behavior.

### Narrative Role

The plaque should feel like a restrained industrial loading marker for a recovered MD2 artifact reconstruction.

### Reference URLs

### Screenshot Paths

- `C:/Users/sanub/OneDrive/Pictures/Screenshots/Screenshot 2026-06-02 055309.png`

### Useful Libraries or Components

- React
- CSS Modules

### Useful Code Patterns

- Semantic `role="status"`
- Real HTML text for `LOADING`
- CSS-only gradients, inset shadows, and decorative rivets
- `prefers-reduced-motion` media query

### What to Borrow

- Small centered plaque
- Near-empty black screen
- Dark worn metal surface
- Subtle rivets
- Restrained text treatment

### What to Avoid

- Sprite or screenshot-based plaque
- Fake loading delay
- Progress bars
- Terminal logs
- Glitch, scanline, or CRT overlays in the first pass
- Extra panels or diagnostic data

### Final Decision

Use the approved transparent plaque image as the visible website asset because the irregular low-resolution metal rendering supports the Quake II-inspired visual language better than a CSS recreation. Preserve hidden accessible loading text in HTML because the visible `LOADING` text is baked into the image.

Create a complete static loading-screen preview with one centered plaque, one compact current-status line, and one bottom progress bar. Keep the preview direct and functional rather than cinematic.

Integrate the approved loading screen with the real Ratamahatta asset-loading lifecycle only on the isolated `/loading-live-preview` route. Use a shared `THREE.LoadingManager` and readiness milestones rather than a fake timer or byte-level progress claim.

### Saved References

- `website-sections/inspo-images/loading-screen/approved-loading-plaque-reference.png`
- `website-sections/inspo-images/loading-screen/quake-2-loading-screen-reference.png`

### Loading Composition Decision

- Borrow: centered plaque hierarchy, compact status line beneath the plaque, bottom progress bar placement, muted industrial framing, bright green progress fill.
- Borrow for live integration: real status updates from model, texture, animation, viewport, and first-frame readiness milestones.
- Reject: direct screenshot use as website background, extra terminal logs, scanlines, animated fade lifecycle, idle pulse, replay lifecycle, trigger-ready lifecycle, visible percentage labels, byte-level progress claims, and hero integration during this pass.
- Implementation status: isolated real-loader preview implemented; production hero integration remains pending.
- Debug behavior: `/loading-live-preview?debugDelay=1` adds short stage spacing only in development for visual inspection and does not determine readiness.

### Approval Status

REAL RATAMAHATTA LOADER INTEGRATION IMPLEMENTED ON ISOLATED PREVIEW ROUTE — AWAITING VISUAL REVIEW

## Entry 02 — Quake II Primary Visual References

### UI Element

Global visual language (loading screen, plaques, selection states, progress, typography, texture archive layout)

### Goal

Inform Ratamahatta archive UI with Quake II–era industrial restraint without copying copyrighted assets.

### Narrative Role

Primary aesthetic anchor for loading-screen composition, plaque treatment, and archive-terminal hierarchy.

### Reference URLs

### Screenshot Paths

- `website-sections/inspo-images/quake-2-primary-refrences/Screenshot 2026-06-02 055322.png`
- `website-sections/inspo-images/quake-2-primary-refrences/Screenshot 2026-06-02 055421.png`
- `website-sections/inspo-images/quake-2-primary-refrences/Screenshot 2026-06-02 055851.png`
- `website-sections/inspo-images/quake-2-primary-refrences/Screenshot 2026-06-02 055902.png`

Source notes: `website-sections/inspo-images/quake-2-primary-refrences/notes`

### Useful Libraries or Components

### Useful Code Patterns

- Original CSS and WebGL interpretation only
- Restrained color usage

### What to Borrow

- Loading-screen composition
- Industrial plaque treatment
- Selected-state behavior
- Progress indicators
- Typography hierarchy
- Texture archive layout
- Restrained color usage

### What to Avoid

- Reproducing copyrighted images, logos, or extracted assets directly
- Literal screenshot or sprite reuse

### Final Decision

Treat these as the **primary** Quake II visual references. Implement patterns in CSS/WebGL; do not embed reference screenshots in production UI.

### Approval Status

DOCUMENTED — PENDING PER-ELEMENT REVIEW

## Entry 03 — Quake I Menu Secondary References

### UI Element

Layout hierarchy, plaque treatment, spacing, restrained texture (secondary only)

### Goal

Borrow structural and compositional ideas from original Quake menus where Quake II references do not apply.

### Narrative Role

Secondary reference for hierarchy and plaque spacing—not a direct Ratamahatta or Quake II look.

### Reference URLs

### Screenshot Paths

- `website-sections/inspo-images/quake-1-menu-references/Quake08092023-122518-14627_thumb.jpg`
- `website-sections/inspo-images/quake-1-menu-references/Quake08092023-122518-18297_thumb.jpg`
- `website-sections/inspo-images/quake-1-menu-references/Quake08092023-122518-94281_thumb.jpg`
- `website-sections/inspo-images/quake-1-menu-references/Quake08092023-122519-24656_thumb.jpg`
- `website-sections/inspo-images/quake-1-menu-references/Quake08092023-122519-45324_thumb.jpg`
- `website-sections/inspo-images/quake-1-menu-references/Quake08092023-122520-32548_thumb.jpg`
- `website-sections/inspo-images/quake-1-menu-references/Quake08092023-122520-47139_thumb.jpg`
- `website-sections/inspo-images/quake-1-menu-references/Quake08092023-122521-89729_thumb.jpg`
- `website-sections/inspo-images/quake-1-menu-references/Quake08092023-122521-93408_thumb.jpg`
- `website-sections/inspo-images/quake-1-menu-references/Quake08092023-122522-59381_thumb.jpg`
- `website-sections/inspo-images/quake-1-menu-references/Quake08092023-122522-78074_thumb.jpg`

Source notes: `website-sections/inspo-images/quake-1-menu-references/nootes`

### Useful Libraries or Components

### Useful Code Patterns

### What to Borrow

- Layout hierarchy
- Plaque treatment
- Spacing
- Restrained texture ideas

### What to Avoid

- Treating these as direct Ratamahatta or Quake II visual references
- Matching original Quake palette, logos, or menu art literally

### Final Decision

**Secondary reference only.** Screenshots are from the original Quake interface, not Quake II. Use for layout hierarchy, plaque treatment, spacing, and restrained texture ideas only.

### Approval Status

DOCUMENTED — SECONDARY REFERENCE ONLY

## Entry 04 — Hero Visual Research

### UI Element

Hero Reconstruction Screen — interactive 3D model viewport, archive classification labels, headline, supporting copy, CTAs, artifact status panel, cursor-parallax, scroll cue, ground plane, CRT overlays, and mobile adaptation.

### Research Date

2026-06-02

### Research Categories Covered

1. Interactive 3D portfolio hero sections
2. Digital museum and artifact-viewer interfaces
3. Game-character inspection screens
4. Retro industrial loading and menu screens
5. Three.js model-viewer compositions
6. Scroll-driven 3D hero reveals
7. Minimal archive metadata layouts
8. Cursor-parallax patterns for 3D scenes
9. Controlled drag-to-inspect interaction
10. Mobile adaptations for WebGL hero sections

### Reference URLs

**Category 1 — Interactive 3D Portfolio Heroes**

- `https://bruno-simon.com/` — Bruno Simon's 2025 folio. Open-source 3D world portfolio with vehicle navigation. Uses matcap rendering (no real lights/shadows), Three.js Journey creator.
- `https://stabondar.com/` — Stas Bondar 2025 portfolio. GSAP Site of the Month. Shows how scroll-driven reveals pair with restrained UI overlays on 3D scenes.
- `https://corentinbernadou.com/` — Swiss-inspired editorial layout with WebGL geometry. Minimalist palette, strong typography hierarchy, subtle 3D integration that doesn't overwhelm 2D content.
- `https://bilal.show/` — Bilal Elmossaoui's scroll-driven 3D story portfolio. Character-based scroll narrative with scene transitions. Useful for thinking about how scroll choreography works with a single character model.
- `https://labs.noomoagency.com/` — Noomo Labs immersive 3D website. Glass jellyfish hero with scroll animation, preloader, mobile adaptations. Full production case study available.
- `https://samsy.ninja/` — WebGPU cyberpunk 3D portfolio (caution: too neon/cyberpunk for Ratamahatta, but technical reference for high-FPS WebGL).
- `https://outlier.cl/` — Simple Three.js hero replacing traditional hero imagery. Reference for restrained 3D hero use.
- `https://www.sebastien-lempens.com/` — Scroll-driven 3D tour through Paris. First-person camera transitions during scroll.

**Category 2 — Digital Museum / Artifact Viewers**

- `https://charactermodel.gallery/` — Dedicated 3D model viewer for video game characters. Clean sparse UI, dark theme, character rotation, format labels. Closest parallel to Ratamahatta's artifact-viewing concept.
- `https://lowlidev.com.au/destiny/gear-viewer` — Destiny Gear Viewer using Three.js custom loader. Technical reference for loading game-asset 3D models with metadata panels.
- `https://modelviewer.dev/` — Google's `<model-viewer>` web component documentation. Camera controls, auto-rotate, staging, AR fallback, mobile touch interaction.
- `https://sketchfab.com/` — Industry-standard 3D model viewer. Orbit controls, metadata sidebars, texture inspection. Useful for interaction pattern reference.

**Category 3 — Game Character Inspection Screens**

- `https://gameuidatabase.com/index.php?scrn=41` — Game UI Database: 1,088 character select screens. Massive reference library for character inspection layouts, camera angles, UI framing.
- `https://convert3d.org/view` — Supports MD2 format viewing in browser. Wireframe mode, material inspection, hierarchy panels. Directly relevant technical reference.

**Category 4 — Retro Industrial Screens**

- (Existing Quake II and Quake I references already documented in Entry 02 and Entry 03)

**Category 5 — Three.js Model Viewer Compositions**

- `https://codepen.io/VoXelo/pen/raNYyBQ` — 3D Hero Section Animation CodePen. Full-viewport Three.js hero with model rotation, dark background.
- `https://codepen.io/designfenix/pen/vYVaYWr` — Hero with 3D Model [ThreeJS] CodePen. Example of model-as-focal-point hero composition.
- `https://github.com/google/model-viewer` — Google's `<model-viewer>` web component. Important for understanding staging, camera-orbit, disable-zoom, auto-rotate patterns.
- `https://threejs.org/examples/` — Official Three.js examples.

**Category 6 — Scroll-Driven 3D Reveals**

- `https://tympanus.net/codrops/2026/04/28/more-than-a-portfolio-building-a-scroll-driven-3d-world-with-something-to-say/` — Codrops case study: scroll-driven 3D world with Three.js, GSAP, WebGL. Philosophical alignment: every design decision should serve a narrative.
- `https://bandinopla-unitree.vercel.app/` — Meet: Mira scroll-driven robot demo. Camera choreography, lighting changes, morph-target animations driven by GSAP ScrollTrigger.
- `https://github.com/SRCarlo/ThreeJS_Animation_Scroll` — Three.js scroll animation with demon bee model. Direct reference for model-scroll interaction pattern (model rotates/moves on scroll).
- `https://dev.to/robinzon100/build-an-award-winning-3d-website-with-scroll-based-animations-nextjs-threejs-gsap-3630` — Tutorial for Next.js + Three.js + GSAP scroll hero. WebGL-lose-context cleanup pattern for React.
- `https://threejs-journey.com/lessons/scroll-based-animation` — Bruno Simon's scroll-based animation lesson. Camera translates with scroll, parallax, section-triggered animations.

**Category 7 — Minimal Archive Metadata Layouts**

- `https://step1.dev/gallery/qccuqukXAc-Ns3IxlAgMK` — Remix Neutra VDL Minimal Archive Layout. Monochromatic palette, typographic hierarchy through weight/size, clean metadata presentation.
- `https://cameronbrooks11.github.io/monospace-web-theme/` — Monospace Web Theme. Character-aligned grid, code-style layouts, relevant for archive-terminal aesthetic.

**Category 8 — Cursor-Parallax for 3D Scenes**

- `https://www.awwwards.com/inspiration/3d-mouse-parallax-ad-personal-portfolio` — Awwwards: 3D Mouse Parallax element with Three.js.
- `https://contra.com/community/bw8iy4sD-dynamic-web-gl-hero-section-design-with` — Three.js point cloud mesh with mouse-reactive particle displacement.

**Category 9 — Drag-to-Inspect Interaction**

- `https://threejs.org/docs/pages/OrbitControls.html` — Official Three.js OrbitControls documentation. minPolarAngle, maxPolarAngle, minAzimuthAngle, maxAzimuthAngle for controlled rotation constraints.
- `https://modelviewer.dev/examples/stagingandcameras/index.html` — `<model-viewer>` camera control patterns: disable-pan, disable-zoom, camera-orbit, auto-rotate, interpolation.
- `https://p5js.org/examples/3d-orbit-control/` — p5.js orbit control reference.

**Category 10 — Mobile WebGL Adaptation**

- See mobile adaptation notes in the Noomo Labs case study (`https://noomoagency.com/insights/noomo-labs-immersive-3d-website`) for strategy on mobile 3D performance and interaction simplification.
- `<model-viewer>` documentation covers touch gestures, AR fallback, reduced quality options for mobile.
- General principle from multiple references: disable parallax on mobile, reduce pixel ratio, simplify or hide non-essential UI panels, stack content vertically, provide fallback image for WebGL failures.

### Useful Components or Libraries

- `Three.js OrbitControls` — constrained rotation for artifact inspection (minPolarAngle, maxPolarAngle, minAzimuthAngle, maxAzimuthAngle already used in prototype)
- `GSAP ScrollTrigger` — scroll-driven camera choreography and section transitions (already listed in tech stack)
- `@google/model-viewer` — conceptual reference only; not recommended as replacement for custom Three.js scene since Ratamahatta uses MD2 format, dynamic lighting, and custom controls
- `THREE.LoadingManager` — already integrated in live-loading preview
- `THREE.BoxHelper` — already used in prototype for bounds visualization

### Useful Code Patterns

- Matcap rendering (Bruno Simon): avoids real lights/shadows, predictable visual quality, performant. Not suitable for Ratamahatta since the prototype uses real lighting for the textured model.
- ScrollTrigger + camera position interpolation (Bandinopla, Codrops): map scroll progress to camera X/Y/Z, useful for hero-to-overview transition
- Controlled OrbitConstraints (prototype already implements): min/max polar/azimuth angles, disable pan, disable zoom for hero
- Lenis smooth scroll + GSAP (Robinzon100): smooth scroll wrapper for scroll-based 3D
- WebGL-lose-context cleanup pattern for React effect return
- CSS-only scanlines, grain, vignette via pseudo-elements (avoids WebGL post-processing cost)
- Model-viewer staging pattern: ground plane + model + soft shadow for artifact presentation

### What to Borrow

**Composition Ideas:**
- Corentin Bernadou's Swiss-style editorial layout: strong typography, restrained color, clear hierarchy, WebGL as accent not distraction
- Bruno Simon's approach of keeping the 3D scene as the dominant visual while HTML overlays provide structure
- charactermodel.gallery's sparse dark UI with technical labels around the model viewport
- Noomo Labs' mobile adaptation strategy: simplify interactions, maintain visual core
- Game UI Database character select layouts: camera angled slightly above, model centered in lower-third, metadata framing the edges
- Bilal.show's scroll-driven character reveal: the character (Ratamahatta) could be revealed through scroll, turning from back to face camera

**Interaction Ideas:**
- Constrained orbit controls (already in prototype): azimuth -38 to +38 degrees, polar 32 to 58 degrees — prevents disorienting full rotation, keeps model facing camera range
- Scroll-triggered camera push-in (Bruno Simon / Sakharov pattern): initial hero view is full-body, scroll pushes camera to torso/head for detail
- Subtle cursor-parallax on the model (not full scene): model yaw follows cursor X slightly, model pitch follows cursor Y — within the constrained orbit range
- Minimal scroll cue at bottom: `SCROLL TO INSPECT` in Share Tech Mono, subtle green pulse
- Drag-to-inspect clearly cued by a faint rotation hint on initial load (model auto-rotates slowly until first user interaction, then stops)

**Motion Ideas:**
- Loading → hero fade transition should be immediate (already spec'd), no cinematic hold
- Model idle animation continues from prototype
- On hero entry, a slow camera arc from 3/4 profile to straight-on over 2-3 seconds, then stops
- Scroll cue fades out after first scroll interaction
- Status panel labels could update on hover/reveal of different model parts (future section)

**Typography:**
- Headline `RATAMAHATTA` in condensed industrial sans-serif (Azeret Mono or similar), large, could be slightly tracking-widened
- Subtitle and labels in Share Tech Mono
- Metadata panel in compact monospace with wide letter spacing

### What to Avoid

- Full 360-degree uncontrolled orbit (disorienting, breaks the "artifact examination" framing)
- Particle systems, floating debris, lens flares, chromatic aberration, excessive bloom, heavy blur
- Cyberpunk neon color schemes (samsy.ninja style — impressive but wrong aesthetic)
- Glassmorphism, rounded cards, floating panels with heavy backdrop blur
- Auto-rotate that cannot be stopped by user interaction
- Scroll hijacking that breaks browser-native scroll
- Fictional lore panels or invented backstory in the hero
- Tutorial-style tooltips or onboarding overlays
- Spline-exported scenes (lose Three.js integration flexibility, add dependency)
- `@google/model-viewer` as drop-in replacement (MD2 format not supported, would lose animation control)

### Practicality Assessment

| Idea | Practical | Implementation Cost | Notes |
|------|-----------|-------------------|-------|
| Constrained orbit controls | Yes, already implemented | Free (built into prototype) | Expand to hero scene |
| Scroll-triggered camera push-in | Yes | Medium (GSAP ScrollTrigger integration) | Map scroll to camera Z |
| Cursor-parallax on model | Yes | Low (mouse move → lerped rotation) | Must not override orbit controls |
| Loading → hero reveal | Yes, already designed | Low (live loading scene disposal) | Already spec'd |
| Archive status panel overlay | Yes | Low (CSS overlay, static labels) | Update values from scene state |
| Scroll cue | Yes | Low (CSS animation) | Fade out on first scroll |
| Desktop: left copy + right model | Yes | Medium (CSS grid/flex layout) | Match hero-section.md spec |
| Mobile: model above copy | Yes | Low (CSS reorder) | Stack vertically |
| Ground plane fade into black | Yes | Low (material opacity or gradient) | Improves cinematic depth |
| CRT scanline overlay | Yes, with caution | Low (CSS pseudo-element) | Must be subtle and toggleable |
| Full scroll-driven hero transition | Yes | High (ScrollTrigger + camera animation) | Phase 3 work |
| Model diagnostic render modes in hero | Deferred | High | Move to geometry section |
| Mobile WebGL fallback image | Yes | Low | Static screenshot of model |

### Support Matrix

| Reference | Composition | Model Interaction | Reveal Motion | Typography | Metadata Panel | Mobile Behavior | Performance Strategy |
|-----------|:-----------:|:-----------------:|:-------------:|:----------:|:--------------:|:---------------:|:--------------------:|
| bruno-simon.com | ★★★★ | ★★★★★ | ★★★★ | ★★★ | ★★ | ★★★ | ★★★★★ |
| corentinbernadou.com | ★★★★★ | ★★★ | ★★★★ | ★★★★★ | ★★★ | ★★★★ | ★★★★ |
| stabondar.com | ★★★★ | ★★★ | ★★★★★ | ★★★★ | ★★★ | ★★★ | ★★★★ |
| bilal.show | ★★★ | ★★★★★ | ★★★★★ | ★★★ | ★ | ★★★ | ★★★ |
| charactermodel.gallery | ★★★★ | ★★★★★ | ★ | ★★★ | ★★★★★ | ★★★★ | ★★★★ |
| noomoagency.com | ★★★★★ | ★★★★ | ★★★★★ | ★★★★ | ★★ | ★★★★★ | ★★★★ |
| labs.noomoagency.com | ★★★★★ | ★★★★ | ★★★★★ | ★★★ | ★★ | ★★★★★ | ★★★★ |
| modelviewer.dev | ★★★ | ★★★★★ | ★★★ | ★★ | ★★ | ★★★★★ | ★★★★★ |
| outlier.cl | ★★★ | ★★★ | ★★ | ★★ | ★ | ★★★ | ★★★★ |
| gameuidatabase.com | ★★★★★ | ★ | ★ | ★★★★ | ★★★★★ | ★★★ | N/A |

### Screenshot Paths

- `website-sections/inspo-images/hero/` — Directory created for hero reference images. No screenshots captured during this research pass.

### Open Design Decisions

1. **CTA behavior in hero**: Should `[ BEGIN RECONSTRUCTION ]` trigger scroll to next section or trigger an in-hero state change (model loading animation replay)? Needs spec discussion.
2. **Scroll-camera transition scope**: How far should the hero scroll transition go? Full camera position/rotation change, or just a subtle dolly push? The transition should feel like "moving into the archive" not "leaving the hero."
3. **Metadata panel location**: Top-left (like an archive header), bottom-left (near copy), or floating near the model viewport? Each placement changes how the user scans the composition.
4. **Ground plane visibility in hero**: Should the grass plane be visible across the full viewport width, or fade into black at the edges for a more cinematic framed look?
5. **Model default pose**: Should the hero load with the model in its idle animation pose (as prototype does), or should there be a "frozen" hero stance that transitions to animation after loading?
6. **Cursor-parallax scope**: Affect camera orbit, model rotation, UI panel position, or a combination? Parallax should feel like the artifact is being examined under a light, not like a gimmick.
7. **Mobile model interaction**: Simplified drag only (no parallax), or should mobile users get tap-to-rotate increments (45-degree snaps)?
8. **Scroll cue persistence**: Fade after first scroll, or remain visible at bottom until user leaves hero section?
9. **Nav bar visibility in hero**: Should the nav bar be visible from hero load, or only appear on scroll? The current hero spec has the model and copy filling the full viewport — the nav bar may compete.
10. **Diagnostic labels in hero**: The hero-section.md lists status labels, but should they be visible immediately, or only after the loading sequence completes?

### Five Strongest References

1. **charactermodel.gallery** — Most directly relevant: game character 3D viewer with dark sparse UI, technical labels, constrained orbit, artifact-presentation framing.
2. **corentinbernadou.com** — Best editorial composition reference: Swiss-design typography, dark-minimal palette, WebGL as accent not distraction, strong hierarchy.
3. **noomoagency.com (Noomo Labs)** — Best production reference for a Three.js scroll-driven hero with preloader, mobile adaptation, and real performance strategies documented in their case study.
4. **bruno-simon.com** — Gold standard for Three.js portfolio composition: model as primary subject, HTML-as-overlay pattern, open-source codebase available, proven performance approach.
5. **gameuidatabase.com (Character Select screens)** — Best layout-framing reference: 1,088 character inspection screens showing how games frame a character model with UI, metadata labels, and camera positioning.

### Most Useful Composition Ideas

- **Swiss-editorial hero**: Copy aligned to a strong left grid, model occupying the right 60% of viewport, metadata labels positioned at intersection points (Corentin Bernadou approach). This is the strongest composition direction for the hero because it balances the archival UI with the model as primary subject.
- **Character-model-gallery framing**: Dark near-black full viewport, model centered/slightly offset, small technical labels near the model edges, headline in the lower zone (charactermodel.gallery approach). Works well if the copy should be subordinate to the model.
- **Split-screen archive**: Left panel is the "archive dossier" (classification, headline, metadata, CTAs), right side is the interactive viewport. This matches the existing hero-section.md spec exactly.

### Most Useful Interaction Ideas

- **Constrained orbit + cursor parallax**: The prototype already constrains orbit to -38°/+38° azimuth and 32°/58° polar. Add a subtle lerped parallax within those constraints so the model responds to cursor without breaking the controlled-examination feel.
- **Scroll-triggered camera dolly**: On first scroll, the camera pushes in slightly (from Z=4.8 to Z=3.5) and the hero content fades into the next section. This creates the "entering the archive" feeling without dramatic reorientation.
- **Auto-rotate on idle, stop on interaction**: Model slowly rotates on a Y-axis loop (very slow, 30+ second cycle) until the user drags or scrolls. This cues interactivity and shows the model is alive. Already a common pattern in `<model-viewer>` and Sketchfab.

### Patterns That Should Be Avoided

- **Cyberpunk neon-drenched UI** (samsy.ninja): Impressive technical work but directly conflicts with the Quake II industrial restraint required.
- **Full 360° free orbit** without constraints: Breaks the artifact-examination framing; the model should feel like it's on a turntable in an archive, not floating in space.
- **Particle backgrounds, floating geometries, animated mesh backgrounds**: These create visual noise and compete with the MD2 model as primary subject. Ratamahatta should be the only 3D element in the hero.
- **Spline-exported scenes**: Locked into Spline's runtime and export limitations; would lose control over Three.js MD2 loader, custom materials, lighting, and animation mixer. Not suitable for this project's requirements.
- **Tutorial-style "drag to rotate" tooltip overlays**: Undermines the archive aesthetic. Better to cue interaction through subtle auto-rotate and cursor change.
- **Heavy post-processing stack**: Bloom, SSR, SSAO, depth of field would crush performance and add visual noise. CSS-based scanlines/grain/vignette are sufficient for atmosphere.
- **Scroll-jacking**: GSAP ScrollTrigger should complement browser scroll, not replace it. Smooth scroll libraries (Lenis) are acceptable but must respect `prefers-reduced-motion`.
- **Loading progress percentage in hero**: Already rejected in the loading plaque spec. Readiness milestones are more appropriate than byte-level progress claims.

### Final Decision (Pending)

No final decision made. This research entry is a reference document for the hero specification phase. The hero will be specified, reviewed, and approved before any implementation begins (per tasks.md and PROJECT_REQUIREMENTS.md).

Next step: Update tasks.md to mark "Research hero status strip" through "Research scroll cue" as researched, then proceed to specify each hero UI element individually.

### Approval Status

RESEARCH COMPLETE — AWAITING HERO SPECIFICATION AND APPROVAL

---

## Summary of Changes

### Files Modified

- `website-guidelines/UI_RESEARCH_LOG.md` — Added Entry 04: Hero Visual Research

### Directories Created

- `website-sections/inspo-images/hero/` — For future hero reference screenshots

### Reference URLs Added

1. https://bruno-simon.com/
2. https://stabondar.com/
3. https://corentinbernadou.com/
4. https://bilal.show/
5. https://labs.noomoagency.com/
6. https://samsy.ninja/
7. https://outlier.cl/
8. https://www.sebastien-lempens.com/
9. https://charactermodel.gallery/
10. https://lowlidev.com.au/destiny/gear-viewer
11. https://modelviewer.dev/
12. https://sketchfab.com/
13. https://gameuidatabase.com/index.php?scrn=41
14. https://convert3d.org/view
15. https://codepen.io/VoXelo/pen/raNYyBQ
16. https://codepen.io/designfenix/pen/vYVaYWr
17. https://github.com/google/model-viewer
18. https://threejs.org/examples/
19. https://tympanus.net/codrops/2026/04/28/more-than-a-portfolio-building-a-scroll-driven-3d-world-with-something-to-say/
20. https://bandinopla-unitree.vercel.app/
21. https://github.com/SRCarlo/ThreeJS_Animation_Scroll
22. https://dev.to/robinzon100/build-an-award-winning-3d-website-with-scroll-based-animations-nextjs-threejs-gsap-3630
23. https://threejs-journey.com/lessons/scroll-based-animation
24. https://step1.dev/gallery/qccuqukXAc-Ns3IxlAgMK
25. https://cameronbrooks11.github.io/monospace-web-theme/
26. https://www.awwwards.com/inspiration/3d-mouse-parallax-ad-personal-portfolio
27. https://contra.com/community/bw8iy4sD-dynamic-web-gl-hero-section-design-with
28. https://threejs.org/docs/pages/OrbitControls.html
29. https://modelviewer.dev/examples/stagingandcameras/index.html
30. https://p5js.org/examples/3d-orbit-control/
31. https://noomoagency.com/insights/noomo-labs-immersive-3d-website

### Screenshots Captured

None. No screenshots were captured during this research pass. The `website-sections/inspo-images/hero/` directory is created and ready for future reference images.

### Code Changed

No application code was modified.

### Five Strongest References

1. **charactermodel.gallery** — Most directly relevant artifact viewer reference
2. **corentinbernadou.com** — Best editorial composition reference
3. **noomoagency.com (Noomo Labs)** — Best production Three.js hero reference
4. **bruno-simon.com** — Gold standard Three.js portfolio composition
5. **gameuidatabase.com** — Best character-inspection layout reference

### Most Useful Composition Ideas

- Swiss-editorial split-screen (left copy, right model)
- Character-model-gallery framing (model centered, sparse periphery labels)
- Archive dossier panel as left-column overlay

### Most Useful Interaction Ideas

- Constrained orbit + subtle cursor parallax
- Scroll-triggered camera dolly push (entering the archive)
- Auto-rotate on idle, stop on first interaction

### Patterns That Should Be Avoided

- Cyberpunk neon aesthetic
- Full 360° uncontrolled orbit
- Particle/floating geometry backgrounds
- Spline exports
- Tutorial tooltip overlays
- Heavy post-processing stack
- Scroll-jacking
- Loading percentage labels in hero

### Unresolved Design Decisions

1. CTA trigger behavior (scroll vs. in-hero state change)
2. Scroll-camera transition scope
3. Metadata panel placement
4. Ground plane visibility range
5. Model default hero pose
6. Cursor-parallax scope
7. Mobile model interaction pattern
8. Scroll cue persistence rule
9. Nav bar visibility in hero
10. Diagnostic label visibility timing
