"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { MD2Loader } from "three/examples/jsm/loaders/MD2Loader.js";

import LoadingPlaque from "@/components/ui/LoadingPlaque";
import LoadingProgressBar from "@/components/ui/LoadingProgressBar";
import LoadingStatusLine from "@/components/ui/LoadingStatusLine";

import styles from "./RatamahattaLiveLoadingScene.module.css";

type MD2Geometry = THREE.BufferGeometry & {
  animations?: THREE.AnimationClip[];
};

type LoadingStage = "model" | "texture" | "frames" | "viewport" | "ready" | "error";

type LoadingManagerSnapshot = {
  requestedUrls: string[];
  completedUrls: string[];
  itemCount: number;
  failures: string[];
};

type RatamahattaLiveLoadingSceneProps = {
  debugDelay?: boolean;
};

const MODEL_URL = "/models/ratamahatta/ratamahatta.md2";
const SKIN_URL = "/models/ratamahatta/skins/ratamahatta.png";
const GRASS_URL = "/textures/terrain/grasslight-big.jpg";
const TERRAIN_SURFACE_Y = -0.01;
const MODEL_BASE_ROTATION_Y = 0.24;
const MODEL_FACING_CORRECTION = Math.PI;
const SHOW_MODEL_BOUNDS = false;
const DEBUG_STAGE_DELAY_MS = 320;
// Keeps the animated MD2 feet just above the plane during small idle-pose shifts.
const GROUND_CLEARANCE = 0.015;

const STAGE_MESSAGES: Record<LoadingStage, string> = {
  model: "loading models/ratamahatta/ratamahatta.md2",
  texture: "loading textures/ratamahatta.png",
  frames: "indexing animation frames",
  viewport: "preparing viewport",
  ready: "artifact ready",
  error: "unable to reconstruct artifact",
};

function clampProgress(progress: number) {
  return Math.max(0, Math.min(100, progress));
}

function wait(ms: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function groundModelToFloor(model: THREE.Object3D, floorY: number) {
  model.updateMatrixWorld(true);

  const boundingBox = new THREE.Box3().setFromObject(model, true);
  const groundingOffset = floorY - boundingBox.min.y + GROUND_CLEARANCE;

  model.position.y += groundingOffset;
  model.updateMatrixWorld(true);

  return new THREE.Box3().setFromObject(model, true);
}

function disposeMaterial(material: THREE.Material | THREE.Material[]) {
  if (Array.isArray(material)) {
    material.forEach((item) => item.dispose());
    return;
  }

  material.dispose();
}

export default function RatamahattaLiveLoadingScene({ debugDelay = false }: RatamahattaLiveLoadingSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<LoadingStage>("model");
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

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
    let character: THREE.Mesh | null = null;
    let terrain: THREE.Mesh | null = null;
    let skinTexture: THREE.Texture | null = null;
    let grassTexture: THREE.Texture | null = null;
    let characterMaterial: THREE.MeshStandardMaterial | null = null;
    let terrainMaterial: THREE.MeshStandardMaterial | null = null;

    const debugDelayEnabled = process.env.NODE_ENV === "development" && debugDelay;
    const managerSnapshot: LoadingManagerSnapshot = {
      requestedUrls: [],
      completedUrls: [],
      itemCount: 0,
      failures: [],
    };

    const publishManagerSnapshot = () => {
      // The live route keeps this data for verification/debugging without exposing a diagnostic panel.
      console.info("Ratamahatta loading manager", {
        requestedUrls: [...managerSnapshot.requestedUrls],
        completedUrls: [...managerSnapshot.completedUrls],
        itemCount: managerSnapshot.itemCount,
        failures: [...managerSnapshot.failures],
      });
    };

    const setLoadingMilestone = async (nextStage: LoadingStage, nextProgress: number) => {
      if (disposed) {
        return;
      }

      setStage(nextStage);
      setProgress(clampProgress(nextProgress));

      if (debugDelayEnabled && nextStage !== "ready" && nextStage !== "error") {
        await wait(DEBUG_STAGE_DELAY_MS);
      }
    };

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);
    scene.fog = new THREE.Fog(0x050505, 2.6, 9);

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 1.8, 4.8);
    camera.lookAt(0, 0.75, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
      });
    } catch (error) {
      console.error("Unable to initialize WebGL renderer.", error);
      void setLoadingMilestone("error", 0);
      return () => {
        disposed = true;
      };
    }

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

    const loadingManager = new THREE.LoadingManager();
    loadingManager.onStart = (url, itemsLoaded, itemsTotal) => {
      managerSnapshot.itemCount = itemsTotal;
      if (!managerSnapshot.requestedUrls.includes(url)) {
        managerSnapshot.requestedUrls.push(url);
      }
      console.info("Ratamahatta asset request started.", { url, itemsLoaded, itemsTotal });
    };
    loadingManager.onProgress = (url, itemsLoaded, itemsTotal) => {
      managerSnapshot.itemCount = itemsTotal;
      if (!managerSnapshot.requestedUrls.includes(url)) {
        managerSnapshot.requestedUrls.push(url);
      }
      if (!managerSnapshot.completedUrls.includes(url)) {
        managerSnapshot.completedUrls.push(url);
      }
      console.info("Ratamahatta asset request completed.", { url, itemsLoaded, itemsTotal });
    };
    loadingManager.onLoad = () => {
      publishManagerSnapshot();
    };
    loadingManager.onError = (url) => {
      managerSnapshot.failures.push(url);
      console.error("Ratamahatta asset request failed.", { url });
    };

    const md2Loader = new MD2Loader(loadingManager);
    const textureLoader = new THREE.TextureLoader(loadingManager);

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
        await setLoadingMilestone("model", 0);
        const geometry = (await md2Loader.loadAsync(MODEL_URL)) as MD2Geometry;
        if (disposed) {
          geometry.dispose();
          return;
        }
        await setLoadingMilestone("texture", 35);

        skinTexture = await textureLoader.loadAsync(SKIN_URL);
        if (disposed) {
          geometry.dispose();
          skinTexture.dispose();
          return;
        }
        await setLoadingMilestone("texture", 60);

        grassTexture = await textureLoader.loadAsync(GRASS_URL);
        if (disposed) {
          geometry.dispose();
          skinTexture.dispose();
          grassTexture.dispose();
          return;
        }
        await setLoadingMilestone("frames", 72);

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

        skinTexture.colorSpace = THREE.SRGBColorSpace;
        skinTexture.magFilter = THREE.NearestFilter;
        skinTexture.minFilter = THREE.NearestMipmapLinearFilter;

        characterMaterial = new THREE.MeshStandardMaterial({
          map: skinTexture,
          metalness: 0.08,
          roughness: 0.72,
        });

        character = new THREE.Mesh(geometry, characterMaterial);
        character.scale.setScalar(0.03);
        character.rotation.y = MODEL_BASE_ROTATION_Y + MODEL_FACING_CORRECTION;
        character.castShadow = true;
        character.receiveShadow = true;
        character.updateMorphTargets();
        scene.add(character);

        grassTexture.colorSpace = THREE.SRGBColorSpace;
        grassTexture.wrapS = THREE.RepeatWrapping;
        grassTexture.wrapT = THREE.RepeatWrapping;
        grassTexture.repeat.set(9, 9);
        grassTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

        terrainMaterial = new THREE.MeshStandardMaterial({
          map: grassTexture,
          color: 0x6f8f2e,
          roughness: 0.92,
        });
        terrain = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), terrainMaterial);
        terrain.rotation.x = -Math.PI / 2;
        terrain.position.y = TERRAIN_SURFACE_Y;
        terrain.receiveShadow = true;
        scene.add(terrain);

        const clips = geometry.animations ?? [];
        if (clips.length > 0) {
          mixer = new THREE.AnimationMixer(character);
          await setLoadingMilestone("frames", 84);

          const idleClip = clips.find((clip) => /stand|idle/i.test(clip.name)) ?? clips[0];
          const idleAction = mixer.clipAction(idleClip);
          idleAction.play();
          mixer.update(0);
          await setLoadingMilestone("viewport", 90);
        }

        const groundedBounds = groundModelToFloor(character, TERRAIN_SURFACE_Y);
        const groundedCenter = groundedBounds.getCenter(new THREE.Vector3());
        controls.target.copy(groundedCenter);
        controls.update();
        await setLoadingMilestone("viewport", 95);

        if (SHOW_MODEL_BOUNDS) {
          boundsHelper = new THREE.BoxHelper(character, 0xff3333);
          scene.add(boundsHelper);
        }

        setSize();
        renderer.render(scene, camera);

        if (disposed) {
          return;
        }

        await setLoadingMilestone("ready", 100);
        setIsReady(true);
        animationFrame = window.requestAnimationFrame(animate);
      } catch (error) {
        if (disposed) {
          return;
        }

        console.error("Unable to reconstruct Ratamahatta artifact.", error);
        await setLoadingMilestone("error", 0);
      }
    };

    setSize();
    window.addEventListener("resize", setSize);
    void loadScene();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", setSize);
      controls.dispose();
      mixer?.stopAllAction();
      if (character) {
        mixer?.uncacheRoot(character);
        scene.remove(character);
        character.geometry.dispose();
        disposeMaterial(character.material);
      }
      if (terrain) {
        scene.remove(terrain);
        terrain.geometry.dispose();
        disposeMaterial(terrain.material);
      }
      if (boundsHelper) {
        scene.remove(boundsHelper);
        boundsHelper.dispose();
      }
      skinTexture?.dispose();
      grassTexture?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [debugDelay]);

  return (
    <section className={styles.screen}>
      <div ref={mountRef} className={styles.mount} />

      {!isReady ? (
        <div className={stage === "error" ? styles.errorLayer : styles.loadingLayer}>
          <div className={styles.centerStack}>
            <LoadingPlaque />
            <LoadingStatusLine message={STAGE_MESSAGES[stage]} />
          </div>

          <div className={styles.progressSlot}>
            <LoadingProgressBar progress={progress} />
          </div>
        </div>
      ) : null}
    </section>
  );
}
