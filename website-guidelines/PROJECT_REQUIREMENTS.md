# RATAMAHATTA ARCHIVE Project Requirements

## 1. Project Overview

`RATAMAHATTA ARCHIVE` is an interactive MD2 artifact study built around the Ratamahatta model used in the official Three.js loader example. The site presents the model as a legacy Quake-era character asset reconstructed through modern browser rendering, interaction design, and technical visualization.

The interface must explain the artifact through interaction. Do not rely on large blocks of text.

## 2. Goals

- Encourage visitors to inspect the model, animation frames, textures, and reconstruction process.
- Demonstrate Three.js, MD2 loading, vertex-animation playback, diagnostic render modes, camera choreography, responsive WebGL, and intentional visual design.
- Provide technical storytelling that separates factual asset context from optional atmospheric flavor.
- Make the implementation contribution visible through a final case-study section and GitHub link.

## 3. Tech Stack

| Technology | Purpose |
| --- | --- |
| Next.js | Application framework |
| TypeScript | Type-safe implementation |
| Three.js | 3D rendering, MD2 loading, animation playback |
| WebGL | Rendering backend |
| GSAP | Planned scroll/camera choreography |
| CSS/Tailwind | Interface styling |

## 4. Dependency Table

| Dependency | Purpose |
| --- | --- |
| `three` | Scene, loaders, animation, renderer |
| `next` | App Router application |
| `react` / `react-dom` | UI runtime |
| `@react-three/fiber` / `@react-three/drei` | Installed for future experimentation; do not migrate the stable prototype without approval |
| `playwright` | Local visual verification |

## 5. Design-System Reference

Use `website-guidelines/STYLE_GUIDE.md` as the authoritative global design system.

Use `website-guidelines/HERO_ARCHITECTURE.md` as the authoritative architecture reference for the first production hero implementation.

## 6. Section Index

- [Design Moodboard](../website-sections/0.design-moodboard.md)
- [Navigation Bar](../website-sections/1.navigation-bar.md)
- [Hero Reconstruction Screen](../website-sections/2.hero-section.md)
- Artifact Overview: to be specified before implementation
- [Geometry Inspection](../website-sections/3.model-inspection.md)
- [Animation Frame Archive](../website-sections/4.behavioral-analysis.md)
- [Texture and Skin Archive](../website-sections/6.skin-equipment-archive.md)
- [Reconstruction Timeline](../website-sections/5.encounter-log.md)
- [Technical Case Study](../website-sections/7.technical-case-study.md)
- [Footer and Attribution](../website-sections/8.footer.md)

## 7. Recommended Source-Code Structure

```text
app/
components/
  sections/
  three/
public/
  models/
  textures/
website-guidelines/
website-sections/
```

Preserve `components/three/RatamahattaPrototype.tsx` as the stable loader prototype. Build production hero components separately after UI research and approval.

The first production hero pass should use direct Three.js. The stable prototype and isolated live-loader preview already prove the direct Three.js architecture; do not migrate the hero to React Three Fiber during the hero-composition milestone.

## 8. Narrative Requirements

- Frame Ratamahatta as a legacy MD2 artifact reconstructed in the browser.
- Use factual labels for format, geometry, animation frames, texture maps, and rendering state.
- Keep optional atmosphere visibly separate from historical or technical claims.
- Do not present invented biography, containment lore, threat classes, or combat-zone recovery as fact.
- Every UI element must support the artifact-reconstruction narrative.

## 9. Responsive Requirements

Desktop should deliver the primary cinematic layout. Mobile must simplify interaction, preserve readable content, and provide fallback behavior where WebGL or motion is constrained.

## 10. Performance Requirements

Avoid unnecessary asset preloading, keep per-frame work minimal, cap expensive visual effects, support reduced motion, and measure performance before adding post-processing.

## 11. Accessibility Requirements

Provide keyboard-accessible controls, visible focus states, readable contrast, semantic content, reduced-motion support, and graceful WebGL failure states.

## 12. Asset Attribution Requirement

Verify and display attribution for the original Ratamahatta model and Three.js example assets before public release. Do not claim authorship of the original model.

## 13. Out-of-Scope Items

- Production hero implementation during documentation phase
- Building the entire interface in one pass
- React Three Fiber migration of the stable prototype
- WebGPU claims before a real WebGPU path exists
- Long wiki-style article content
- Generic SaaS or glassmorphism design language
- Invented lore presented as historical fact

Do not build the entire interface in one pass. Each UI element will be researched, specified, reviewed, and implemented individually.
