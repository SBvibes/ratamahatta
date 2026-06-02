"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { MD2Loader } from "three/examples/jsm/loaders/MD2Loader.js";

type MD2Geometry = THREE.BufferGeometry & {
  animations?: THREE.AnimationClip[];
};

const MODEL_URL = "/models/ratamahatta/ratamahatta.md2";
const SKIN_URL = "/models/ratamahatta/skins/ratamahatta.png";
const GRASS_URL = "/textures/terrain/grasslight-big.jpg";
const TERRAIN_SURFACE_Y = -0.01;
const MODEL_BASE_ROTATION_Y = 0.24;
const MODEL_FACING_CORRECTION = Math.PI;
const SHOW_MODEL_BOUNDS = false;
// Keeps the animated MD2 feet just above the plane during small idle-pose shifts.
const GROUND_CLEARANCE = 0.015;

function groundModelToFloor(model: THREE.Object3D, floorY: number) {
  model.updateMatrixWorld(true);

  const boundingBox = new THREE.Box3().setFromObject(model, true);
  const groundingOffset = floorY - boundingBox.min.y + GROUND_CLEARANCE;

  model.position.y += groundingOffset;
  model.updateMatrixWorld(true);

  return new THREE.Box3().setFromObject(model, true);
}

export default function RatamahattaPrototype() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const mount = mountRef.current;

    if (!mount) {
      return;
    }

    let animationFrame = 0;
    let disposed = false;
    let previousTime = performance.now();
    let mixer: THREE.AnimationMixer | null = null;
    let boundsHelper: THREE.BoxHelper | null = null;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);
    scene.fog = new THREE.Fog(0x050505, 2.6, 9);

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 1.8, 4.8);
    camera.lookAt(0, 0.75, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
    });
    renderer.setClearColor(0x050505, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    mount.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.75, 0);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI * 0.32;
    controls.maxPolarAngle = Math.PI * 0.58;
    controls.minAzimuthAngle = -Math.PI * 0.38;
    controls.maxAzimuthAngle = Math.PI * 0.38;
    controls.update();

    scene.add(new THREE.AmbientLight(0x6f6f6f, 1.4));

    const keyLight = new THREE.SpotLight(0xffffff, 150);
    keyLight.position.set(2.8, 5.2, 5.5);
    keyLight.angle = 0.46;
    keyLight.penumbra = 0.55;
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const fillLight = new THREE.SpotLight(0xcfe8ad, 54);
    fillLight.position.set(-2.5, 3.8, 2.7);
    fillLight.angle = 0.5;
    fillLight.penumbra = 0.6;
    scene.add(fillLight);

    const textureLoader = new THREE.TextureLoader();
    const md2Loader = new MD2Loader();
    const cleanup: Array<() => void> = [];

    const setSize = () => {
      const { clientWidth, clientHeight } = mount;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
    };

    const animate = (time: number) => {
      if (disposed) {
        return;
      }

      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      mixer?.update(delta);
      boundsHelper?.update();
      controls.update();
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(animate);
    };

    const loadScene = async () => {
      try {
        const [geometry, skinTexture, grassTexture] = await Promise.all([
          md2Loader.loadAsync(MODEL_URL) as Promise<MD2Geometry>,
          textureLoader.loadAsync(SKIN_URL),
          textureLoader.loadAsync(GRASS_URL),
        ]);

        if (disposed) {
          geometry.dispose();
          skinTexture.dispose();
          grassTexture.dispose();
          return;
        }

        skinTexture.colorSpace = THREE.SRGBColorSpace;
        skinTexture.magFilter = THREE.NearestFilter;
        skinTexture.minFilter = THREE.NearestMipmapLinearFilter;

        const characterMaterial = new THREE.MeshStandardMaterial({
          map: skinTexture,
          metalness: 0.08,
          roughness: 0.72,
        });

        const character = new THREE.Mesh(geometry, characterMaterial);
        character.scale.setScalar(0.03);
        character.rotation.y = MODEL_BASE_ROTATION_Y + MODEL_FACING_CORRECTION;
        character.castShadow = true;
        character.receiveShadow = true;
        character.updateMorphTargets();
        scene.add(character);

        const clips = geometry.animations ?? [];
        if (clips.length > 0) {
          mixer = new THREE.AnimationMixer(character);
          const idleClip = clips.find((clip) => /stand|idle/i.test(clip.name)) ?? clips[0];
          const idleAction = mixer.clipAction(idleClip);
          idleAction.play();
          mixer.update(0);
        }

        const groundedBounds = groundModelToFloor(character, TERRAIN_SURFACE_Y);
        const groundedCenter = groundedBounds.getCenter(new THREE.Vector3());
        controls.target.copy(groundedCenter);
        controls.update();

        if (SHOW_MODEL_BOUNDS) {
          boundsHelper = new THREE.BoxHelper(character, 0xff3333);
          scene.add(boundsHelper);
        }

        grassTexture.colorSpace = THREE.SRGBColorSpace;
        grassTexture.wrapS = THREE.RepeatWrapping;
        grassTexture.wrapT = THREE.RepeatWrapping;
        grassTexture.repeat.set(9, 9);
        grassTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

        const terrainMaterial = new THREE.MeshStandardMaterial({
          map: grassTexture,
          color: 0x6f8f2e,
          roughness: 0.92,
        });
        const terrain = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), terrainMaterial);
        terrain.rotation.x = -Math.PI / 2;
        terrain.position.y = TERRAIN_SURFACE_Y;
        terrain.receiveShadow = true;
        scene.add(terrain);

        cleanup.push(() => {
          mixer?.stopAllAction();
          mixer?.uncacheRoot(character);
          if (boundsHelper) {
            scene.remove(boundsHelper);
            boundsHelper.dispose();
          }
          geometry.dispose();
          skinTexture.dispose();
          grassTexture.dispose();
          characterMaterial.dispose();
          terrain.geometry.dispose();
          terrainMaterial.dispose();
        });

        setIsLoading(false);
      } catch (error) {
        if (disposed) {
          return;
        }

        setLoadError(error instanceof Error ? error.message : "Unable to load Ratamahatta assets.");
        setIsLoading(false);
      }
    };

    setSize();
    window.addEventListener("resize", setSize);
    animationFrame = window.requestAnimationFrame(animate);
    void loadScene();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", setSize);
      controls.dispose();
      cleanup.forEach((dispose) => dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      <div ref={mountRef} className="absolute inset-0" />
      {isLoading ? (
        <div className="absolute inset-0 grid place-items-center bg-black text-sm uppercase tracking-[0.24em] text-[#8fb65a]">
          Loading Ratamahatta asset
        </div>
      ) : null}
      {loadError ? (
        <div className="absolute inset-0 grid place-items-center bg-black px-6 text-center font-mono text-sm uppercase tracking-[0.18em] text-[#c94235]">
          {loadError}
        </div>
      ) : null}
      <div className="pointer-events-none absolute left-5 top-5 border border-[#5c7f33]/70 bg-black/55 px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#8fb65a]">
        MD2 prototype // idle animation
      </div>
    </section>
  );
}
