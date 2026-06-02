# Production Hero Architecture

## 1. Approved Visual Direction

```text
APPROVED HERO DIRECTION:
EDITORIAL ASYMMETRIC ARCHIVE VIEWER
```

The hero uses a full-screen Three.js canvas with sparse archive copy overlaid on the dark left side and the Ratamahatta model staged large on the right. This direction is derived from the asymmetric archive viewer concept, but it must not become a generic split-screen SaaS landing page.

The canvas should feel continuous across the full hero. The copy must not sit inside a large card, rounded panel, glassmorphism container, dashboard grid, or conventional 50/50 split-screen box.

Approved composition:

```text
FULL-SCREEN THREE.JS CANVAS

LEFT EDGE:
Sparse archive-classification text
Large RATAMAHATTA title
Short factual description
One primary CTA

RIGHT SIDE:
Large interactive Ratamahatta model
Grass plane beneath the model
Strong fade from grass into black negative space

BOTTOM-RIGHT:
Small drag-to-inspect hint

BOTTOM-CENTER:
Minimal scroll cue
```

Approved copy:

```text
ARCHIVE OBJECT: RATAMAHATTA
FORMAT: MD2
ERA: QUAKE-ERA COMMUNITY MODDING

RATAMAHATTA

INTERACTIVE MD2 ARTIFACT STUDY

A legacy character model
reconstructed in the browser.

[ INSPECT ARTIFACT ]
```

Use one CTA only. `[ BEGIN RECONSTRUCTION ]` is rejected because the loader has already reconstructed the artifact before the hero appears.

## 2. Scope of First Implementation Pass

Include:

- Approved loading-screen integration.
- Direct Three.js rendering.
- MD2 model loading.
- Default skin loading.
- Grass terrain loading.
- Idle animation.
- Correct model grounding.
- Correct model-facing direction.
- Constrained drag-to-inspect behavior.
- Responsive desktop/tablet/mobile framing.
- Reduced-motion handling.
- WebGL failure fallback.
- Clean resource disposal.

Defer enhancement layers until after the baseline hero is reviewed.

## 3. Files to Create

Recommended first-pass file structure:

```text
components/
  sections/
    HeroSection.tsx
    HeroSection.module.css

  three/
    RatamahattaHeroScene.tsx
    RatamahattaHeroScene.module.css
    ratamahattaSceneConstants.ts
```

Only add more files when a clear responsibility exists. Avoid introducing `CharacterRig.ts`, `CameraRig.ts`, or `createRatamahattaScene.ts` during the first pass unless the implementation becomes difficult to read without them.

## 4. Files to Modify

Expected production implementation targets:

- The page that will render the production homepage or hero section.
- `components/sections/HeroSection.tsx` and `components/sections/HeroSection.module.css` once created.
- `components/three/RatamahattaHeroScene.tsx`, `components/three/RatamahattaHeroScene.module.css`, and `components/three/ratamahattaSceneConstants.ts` once created.

Do not modify application code during this documentation synchronization step.

## 5. Files That Must Remain Untouched

Do not modify these during the first production hero pass unless explicitly approved:

- `components/three/RatamahattaPrototype.tsx`.
- `components/three/RatamahattaLiveLoadingScene.tsx`.
- `components/three/RatamahattaLiveLoadingScene.module.css`.
- `components/ui/LoadingPlaque.tsx`.
- `components/ui/LoadingPlaque.module.css`.
- `components/ui/LoadingStatusLine.tsx`.
- `components/ui/LoadingStatusLine.module.css`.
- `components/ui/LoadingProgressBar.tsx`.
- `components/ui/LoadingProgressBar.module.css`.
- Existing isolated loading preview routes: `/loading-preview`, `/loading-transition-preview`, and `/loading-live-preview`.
- Approved plaque assets under `public/ui/`.

The stable prototype and completed loading-screen implementation are reference systems, not files to mutate for the production hero.

## 6. Scene Ownership Model

`RatamahattaHeroScene` owns:

- Scene.
- Renderer.
- Camera.
- Lights.
- Terrain.
- Loading manager.
- Animation mixer.
- OrbitControls.
- Cleanup.
- Render loop.

`HeroSection` owns:

- Factual hero copy.
- Primary CTA.
- Drag interaction hint.
- Scroll cue.
- Fallback copy.
- Layout and responsive overlay positioning.

Use direct Three.js for the first production hero. The direct Three.js implementation is already proven. Changing rendering architecture during the hero-composition milestone would introduce risk without improving the approved first-pass scope.

Do not migrate to React Three Fiber during the first production hero pass.

## 7. Character Rig Structure

Use a dedicated parent rig group:

```text
characterRig
  └── characterMesh
```

Transform ownership:

- `characterMesh.scale`: MD2 scale, currently `0.03` in the prototype.
- `characterMesh.rotation.y`: base model-facing correction, currently `MODEL_BASE_ROTATION_Y + MODEL_FACING_CORRECTION`.
- `characterMesh.position.y`: grounding offset after bounding-box measurement.
- `characterRig.rotation.y`: presentation rotation, user-inspection offsets, and future section choreography.
- `terrain.position.y`: terrain surface height.
- `camera` and controls target: framing and inspection view.

Grounding belongs on `characterMesh.position.y`. Presentation rotation belongs on `characterRig.rotation.y`. Future scroll choreography should act on the rig or camera, not overwrite grounding. OrbitControls should remain constrained. Future enhancements should not require rewriting the loader.

## 8. Camera Strategy

Start from the proven prototype camera:

- FOV: `40`.
- Desktop position: approximately `(0, 1.8, 4.8)` before final composition adjustment.
- Target: grounded model center, approximately `(0, 0.75, 0)` after bounding-box grounding.
- No zoom in hero mode.
- No pan in hero mode.
- Constrained polar angle: approximately `Math.PI * 0.32` to `Math.PI * 0.58`.
- Constrained azimuth: approximately `-Math.PI * 0.38` to `Math.PI * 0.38`.

For the approved composition, frame the model to the right through camera/target presets and layout-safe canvas composition rather than moving the whole scene. Tablet and mobile presets may adjust camera distance, FOV, or target height to preserve model visibility.

Interaction priority:

```text
drag input > responsive framing > idle animation
```

Cursor parallax and scroll choreography are deferred, so the first pass should not need a complex camera rig.

## 9. Loading-Screen Integration

Move the approved loading screen from the isolated live-loader preview into the production hero by preserving:

- Approved loading plaque.
- Approved status line.
- Approved bottom progress bar.
- Shared `THREE.LoadingManager`.
- Readiness-milestone progress.
- No fake production delay.
- Immediate removal after first render-ready frame.
- Development-only `debugDelay=1` support where practical.

Recommended production milestones:

```text
0    loading models/ratamahatta/ratamahatta.md2
35   loading textures/ratamahatta.png
60   loading terrain texture
72   indexing animation frames
84   preparing animation state
90   preparing viewport
95   first render pass pending
100  artifact ready
```

First render-ready frame means the model, texture, terrain, lights, animation mixer, idle action, grounding, controls target, responsive size, and one explicit `renderer.render(scene, camera)` call have completed.

## 10. Responsive Strategy

Desktop:

- Full viewport hero.
- Copy overlays the dark left side.
- Model is staged large on the right.
- Terrain fades into black before competing with copy.

Tablet:

- Preserve the same visual relationship with adjusted camera distance or FOV.
- Reduce hint/cue size if needed.
- Keep drag interaction constrained.

Mobile:

- Preserve a real WebGL model where supported.
- Use a reduced-height viewport if needed.
- Stack copy below or above the viewport as needed.
- Disable cursor-only interactions.
- Preserve touch drag where practical.
- Provide readable static fallback if WebGL initialization fails.
- Prevent horizontal overflow.
- Prioritize model visibility and readable copy.

## 11. Reduced-Motion Strategy

Reduced motion should keep the hero understandable without requiring animation.

- No cursor parallax in the first pass.
- No auto-rotation in the first pass.
- No scroll-driven camera choreography in the first pass.
- Keep drag-to-inspect available because it is user-initiated.
- Loading screen should not use fake delay or cinematic transitions.
- Consider pausing idle animation or rendering it only after user interaction; final behavior should be verified visually.
- Scroll cue should be static.

## 12. WebGL Failure Fallback

If WebGL initialization fails or the scene cannot be constructed:

- Show readable fallback copy within `HeroSection`.
- Keep the approved hero copy and `[ INSPECT ARTIFACT ]` available.
- Use a static Ratamahatta image if available.
- Avoid alarming error language.
- Do not show raw exception text to visitors.
- Log technical details to the console during development.

Fallback messaging can use factual archive language such as:

```text
3D VIEWPORT UNAVAILABLE — STATIC ARCHIVE DISPLAYED
```

## 13. Cleanup and Resource Disposal

The production scene must clean up all direct Three.js resources.

Required cleanup:

- Cancel `requestAnimationFrame`.
- Remove resize and visibility listeners.
- Disconnect any `ResizeObserver`.
- Dispose `OrbitControls`.
- Stop mixer actions.
- `uncacheRoot` for the character mesh.
- Remove character rig and terrain from the scene.
- Dispose geometries.
- Dispose materials.
- Dispose textures.
- Dispose debug helpers if any exist in development.
- Dispose renderer.
- Remove renderer DOM element.
- Guard async loader completion with a `disposed` flag.

Also pause or stop render-loop work when the document is hidden, then reset `previousTime` when visible again to avoid a large animation delta.

## 14. Future Extension Hooks

The baseline should leave room for future features without requiring a rewrite.

- Animation controls: retain access to loaded `AnimationClip[]`, active `AnimationMixer`, and current action.
- Skin switching: centralize texture/material ownership so alternate textures can be loaded and disposed cleanly.
- Wireframe mode: keep material switching possible without rebuilding the scene.
- Selected-region inspection: use camera or `characterRig` target offsets instead of changing grounded mesh position.
- Scroll-based transitions: future choreography should set camera or rig targets, not directly overwrite drag state or grounding.
- Debug overlays: keep helpers behind development flags and out of the first production hero.

## 15. Deferred Enhancements

Defer until after baseline hero review:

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

## 16. Verification Checklist

Before baseline hero review:

- `npm run lint` passes.
- `npm run build` passes.
- Loading plaque appears with approved PNG/WebP asset.
- Status line updates through real readiness milestones.
- Bottom progress bar reaches readiness completion.
- Loading UI disappears only after first render-ready frame.
- Model loads with default skin.
- Idle animation plays unless reduced-motion behavior disables it.
- Model is correctly grounded.
- Model faces the approved direction.
- Grass plane is preserved and fades into black.
- Drag inspection is constrained.
- Copy overlays the left side without a large card or panel.
- One CTA is present: `[ INSPECT ARTIFACT ]`.
- No metadata dashboard strip appears in the hero.
- Mobile has no horizontal overflow.
- WebGL fallback is readable.
- Stable prototype remains untouched.
- Completed loading-screen implementation remains untouched.
