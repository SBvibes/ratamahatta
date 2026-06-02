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
- Reject: direct screenshot use as website background, extra terminal logs, scanlines, animated fade lifecycle, idle pulse, replay lifecycle, trigger-ready lifecycle, visible percentage labels, byte-level progress claims, fake production delay, and cinematic holds.
- Implementation status: minimal loading screen approved; PNG/WebP plaque approved; status line approved; bottom progress bar approved; isolated real-loader preview implemented and approved. Production hero integration remains pending.
- Debug behavior: `/loading-live-preview?debugDelay=1` adds short stage spacing only in development for visual inspection and does not determine readiness.
- Preservation behavior: existing isolated preview routes must remain available for future debugging: `/loading-preview`, `/loading-transition-preview`, and `/loading-live-preview`.

### Approval Status

APPROVED — PRODUCTION HERO INTEGRATION PENDING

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

Resolved decisions are captured in `website-sections/2.hero-section.md` and `website-guidelines/HERO_ARCHITECTURE.md`. Remaining open questions for the baseline hero are intentionally narrow:

1. **Fallback image source**: generated prototype screenshot or dedicated fallback asset?
2. **Scroll cue treatment**: text, minimal mark, or both?
3. **Drag hint dismissal**: first interaction, timer, or both?
4. **Reduced-motion idle behavior**: pause on frame 0 or freeze after first render?
5. **Navigation timing**: nav remains deferred, but later implementation must decide whether it appears on hero load or after scroll.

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

### Final Decision

The approved hero direction is `EDITORIAL ASYMMETRIC ARCHIVE VIEWER`. This is derived from Concept A, but the implementation must not become a generic split-screen SaaS landing page. The production hero should use a full-screen Three.js canvas with sparse archive copy overlaid on the dark left side, a large interactive Ratamahatta model on the right, the grass plane fading strongly into black, a small bottom-right drag hint, and a minimal bottom-center scroll cue.

Use one CTA only: `[ INSPECT ARTIFACT ]`. Reject `[ BEGIN RECONSTRUCTION ]` because the approved loading sequence has already reconstructed the artifact before the hero appears.

The first implementation pass should prove composition and core interaction only: idle animation, constrained drag-to-inspect behavior, correct grounding, correct model-facing direction, responsive framing, reduced-motion handling, WebGL fallback, and approved loading-screen integration.

Defer cursor parallax, auto-rotation, scroll-driven camera choreography, wireframe mode, texture switching, diagnostic panels, navigation, geometry-inspection controls, GSAP, custom shaders, CRT overlays, and post-processing until after the baseline hero is reviewed.

### Approval Status

APPROVED DIRECTION — BASELINE HERO IMPLEMENTED FOR REVIEW

### Phase 3A Implementation Decision

- The production baseline uses the approved `EDITORIAL ASYMMETRIC ARCHIVE VIEWER` direction with a full-screen direct Three.js canvas, sparse left-side archival copy, a large right-weighted Ratamahatta model, muted grass terrain, CSS terrain fade into black, bottom-right drag hint, and bottom-center scroll cue.
- The scene uses the stable prototype/live-loader logic as reference but remains in new production files so the prototype and isolated loading routes stay available for debugging.
- No implementation screenshots materially changed the design decision during this pass.

### Phase 3A Loader Regression Fix

- Cause: the production scene shell was absolutely positioned without its own desktop height guarantee, which could leave the Three.js mount measuring as effectively heightless during initialization and prevent a reliable render-ready reveal.
- Fix: the production scene shell now establishes full viewport height, falls back to `window.innerHeight` during renderer sizing, and fires an explicit `onReady` callback after the first successful render-ready frame.
- Shared loading components changed: no.
- Isolated live-loading route status: remained functional.
- Approved plaque asset status: production route still renders `components/ui/LoadingPlaque.tsx`, which uses `/ui/loading-plaque.webp` with only hidden accessible text.
- Hero reveal status: readiness now reaches the explicit first-frame callback path before the overlay is removed.

### Phase 3A Baseline Refinement

- Supplied screenshots indicated two material baseline refinements: the production loading progress bar needed bottom-center alignment, and the large `RATAMAHATTA` heading needed optical left-edge correction against the metadata/body column.
- Production loader refinement: progress bar is centered with `left: 50%` and `translateX(-50%)`; width is restrained at `min(68vw, 920px)` and `min(88vw, 920px)` on mobile.
- Loading timing refinement: `MINIMUM_LOADING_SCREEN_MS` is `1400` so the approved Quake II-inspired loading composition is perceptible after real readiness without faking individual milestones. Reduced-motion and development debug timing avoid stacking into an excessive hold.
- Hero copy refinement: metadata, title, subtitle, body, CTA, and hints reveal in a restrained staged sequence; the title is intentionally faster than metadata and the full sequence remains short.
- Accessibility decision: typed visual fragments are `aria-hidden`; a complete final-text representation is present for assistive technology so screen readers do not receive character-by-character announcements.
- Screenshots were not available as files in this session, so no new screenshot paths were added.

### Phase 3A TextType Replacement

- The first local `useTypewriter` hook was replaced because the hero reveal needed a clearer component boundary and state machine.
- React Bits `TextType` was used as the conceptual source reference, but the project implementation is adapted rather than copied blindly.
- Local component: `components/ui/TextType.tsx` with `components/ui/TextType.module.css`.
- Removed features not needed for the baseline hero: deletion, reverse mode, looping, rotating text arrays, text-color arrays, IntersectionObserver start behavior, pause duration, and sentence cycling.
- GSAP cursor blinking was intentionally omitted; the local cursor uses CSS keyframes and disables animation for reduced-motion users.
- Hero sequencing is explicit in `HeroSection`: metadata, fast title reveal, subtitle, description, controls, complete.
- Accessibility remains based on hidden complete text plus `aria-hidden` animated visual copy so screen readers do not receive character-by-character announcements.
- No external source-code attachment was available to save under `website-sections/reference-code/` during this pass.

### Phase 3A Reveal Stall Fix

- Regression shown by supplied screenshots: the reveal completed metadata and title, then stalled before subtitle, description, CTA, scroll cue, and drag hint appeared.
- Cause: the title phase used a hidden `display: none` animation sentinel with `onAnimationEnd`; because the element was not rendered visually, its animation callback did not fire reliably and `title -> subtitle` did not advance.
- Fix: `HeroSection` now advances `title -> subtitle` with one cleaned-up `useEffect` timeout using `TITLE_REVEAL_DURATION_MS = 340`.
- Later phases remain unchanged: `TextType` completion advances subtitle to description and description to controls; a cleaned-up controls timeout advances controls to complete.
- Screenshot files were not available as attachments in this session, so `hero-reveal-stalled-after-title.png` and `hero-baseline-expected-complete-state.png` still need to be saved manually if needed.
