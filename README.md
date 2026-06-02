# Ratamahatta Archive Prototype

First technical milestone for an interactive Ratamahatta Archive site.

This build intentionally renders only a bare model viewer:

- Loads the official Three.js Ratamahatta MD2 body.
- Applies the `ratamahatta.png` skin.
- Plays the idle/stand morph-target animation.
- Adds the official grass terrain texture.
- Allows limited model rotation through OrbitControls.

## Run

```bash
npm run dev
```

Open `http://localhost:3000`.

## Asset Attribution

The Ratamahatta MD2 model, skin, and grass texture are sourced from the official Three.js examples repository:

- `examples/models/md2/ratamahatta/`
- `examples/textures/terrain/grasslight-big.jpg`

Three.js is MIT licensed. The interface, rendering setup, and interaction design in this repository are separate implementation work for the Ratamahatta Archive prototype.
