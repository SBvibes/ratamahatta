"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { MD2Loader } from "three/examples/jsm/loaders/MD2Loader.js";

import LoadingPlaque from "@/components/ui/LoadingPlaque";
import LoadingProgressBar from "@/components/ui/LoadingProgressBar";
import LoadingStatusLine from "@/components/ui/LoadingStatusLine";

import {
  CAMERA_FAR,
  CAMERA_FOV,
  CAMERA_NEAR,
  CONTROLS_MAX_AZIMUTH,
  CONTROLS_MAX_POLAR,
  CONTROLS_MIN_AZIMUTH,
  CONTROLS_MIN_POLAR,
  DEBUG_STAGE_DELAY_MS,
  DESKTOP_CAMERA_POSITION,
  GRASS_URL,
  GROUND_CLEARANCE,
  MOBILE_CAMERA_POSITION,
  MODEL_BASE_ROTATION_Y,
  MODEL_FACING_CORRECTION,
  MODEL_SCALE,
  MODEL_URL,
  MINIMUM_LOADING_SCREEN_MS,
  PRESENTATION_ROTATION_Y,
  SHOW_MODEL_BOUNDS,
  SKIN_URL,
  TABLET_CAMERA_POSITION,
  TERRAIN_SURFACE_Y,
} from "./ratamahattaSceneConstants";
import styles from "./RatamahattaHeroScene.module.css";

type MD2Geometry = THREE.BufferGeometry & { animations?: THREE.AnimationClip[] };
type LoadingStage = "model" | "skin" | "grass" | "frames" | "viewport" | "ready" | "error";

type RatamahattaHeroSceneProps = {
  debugDelay?: boolean;
  onReady?: () => void;
  onFallbackChange?: (isFallback: boolean) => void;
};

const STAGE_MESSAGES: Record<LoadingStage, string> = {
  model: "loading models/ratamahatta/ratamahatta.md2",
  skin: "loading textures/ratamahatta.png",
  grass: "loading textures/ratamahatta.png",
  frames: "indexing animation frames",
  viewport: "preparing viewport",
  ready: "artifact ready",
  error: "unable to reconstruct artifact",
};

function clampProgress(progress: number) {
  return Math.max(0, Math.min(100, progress));
}

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function groundModelToFloor(model: THREE.Object3D, floorY: number) {
  model.updateMatrixWorld(true);
  const boundingBox = new THREE.Box3().setFromObject(model, true);
  model.position.y += floorY - boundingBox.min.y + GROUND_CLEARANCE;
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

function getCameraPreset(width: number) {
  if (width < 700) {
    return MOBILE_CAMERA_POSITION;
  }

  if (width < 1100) {
    return TABLET_CAMERA_POSITION;
  }

  return DESKTOP_CAMERA_POSITION;
}

function logHeroLoader(message: string, payload?: unknown) {
  if (process.env.NODE_ENV === "development") {
    console.log(`[hero-loader] ${message}`, payload ?? "");
  }
}

export default function RatamahattaHeroScene({
  debugDelay = false,
  onReady,
  onFallbackChange,
}: RatamahattaHeroSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<LoadingStage>("model");
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [hasFallback, setHasFallback] = useState(false);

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
    let characterMesh: THREE.Mesh | null = null;
    let characterRig: THREE.Group | null = null;
    let terrain: THREE.Mesh | null = null;
    let skinTexture: THREE.Texture | null = null;
    let grassTexture: THREE.Texture | null = null;
    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let resizeObserver: ResizeObserver | null = null;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const debugDelayEnabled = process.env.NODE_ENV === "development" && debugDelay;
    const loadingStartedAt = performance.now();

    const safeSetFallback = (nextFallback: boolean) => {
      if (disposed) {
        return;
      }

      setHasFallback(nextFallback);
      onFallbackChange?.(nextFallback);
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

    const waitForMinimumLoadingScreen = async () => {
      if (reducedMotion || debugDelayEnabled) {
        return;
      }

      const remainingMs = MINIMUM_LOADING_SCREEN_MS - (performance.now() - loadingStartedAt);

      if (remainingMs > 0) {
        await wait(remainingMs);
      }
    };

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020402);
    scene.fog = new THREE.Fog(0x020402, 3.3, 8.8);

    const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, CAMERA_NEAR, CAMERA_FAR);

    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch (error) {
      console.error("Unable to initialize Ratamahatta hero WebGL renderer.", error);
      void setLoadingMilestone("error", 0);
      safeSetFallback(true);
      return () => {
        disposed = true;
      };
    }

    renderer.setClearColor(0x020402, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    mount.appendChild(renderer.domElement);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = !reducedMotion;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = CONTROLS_MIN_POLAR;
    controls.maxPolarAngle = CONTROLS_MAX_POLAR;
    controls.minAzimuthAngle = CONTROLS_MIN_AZIMUTH;
    controls.maxAzimuthAngle = CONTROLS_MAX_AZIMUTH;

    scene.add(new THREE.AmbientLight(0x68705c, 1.05));

    const keyLight = new THREE.SpotLight(0xf7f3e4, 118);
    keyLight.position.set(2.5, 5.4, 5.3);
    keyLight.angle = 0.42;
    keyLight.penumbra = 0.62;
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const fillLight = new THREE.SpotLight(0xa9c57b, 22);
    fillLight.position.set(-2.8, 3.4, 2.2);
    fillLight.angle = 0.48;
    fillLight.penumbra = 0.7;
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xd8e3c0, 1.2);
    rimLight.position.set(-3.5, 2.5, -3.8);
    scene.add(rimLight);

    const loadingManager = new THREE.LoadingManager();
    loadingManager.onError = (url) => {
      console.error("Ratamahatta hero asset request failed.", { url });
    };

    const md2Loader = new MD2Loader(loadingManager);
    const textureLoader = new THREE.TextureLoader(loadingManager);

    const setSize = () => {
      if (!renderer || disposed) {
        return;
      }

      const width = Math.max(1, mount.clientWidth);
      const height = Math.max(1, mount.clientHeight || window.innerHeight);
      const preset = getCameraPreset(width);

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.set(preset.x, preset.y, preset.z);
      camera.updateProjectionMatrix();
      controls?.update();
    };

    const handleVisibilityChange = () => {
      previousTime = performance.now();
    };

    const animate = (time: number) => {
      if (disposed || !renderer || !controls || document.hidden) {
        if (!disposed) {
          animationFrame = window.requestAnimationFrame(animate);
        }
        return;
      }

      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      mixer?.update(reducedMotion ? 0 : delta);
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
        logHeroLoader("model loaded");
        await setLoadingMilestone("skin", 35);

        skinTexture = await textureLoader.loadAsync(SKIN_URL);
        if (disposed) {
          geometry.dispose();
          skinTexture.dispose();
          return;
        }
        logHeroLoader("character texture loaded");
        await setLoadingMilestone("grass", 60);

        grassTexture = await textureLoader.loadAsync(GRASS_URL);
        if (disposed) {
          geometry.dispose();
          skinTexture.dispose();
          grassTexture.dispose();
          return;
        }
        logHeroLoader("grass texture loaded");
        await setLoadingMilestone("frames", 72);

        skinTexture.colorSpace = THREE.SRGBColorSpace;
        skinTexture.magFilter = THREE.NearestFilter;
        skinTexture.minFilter = THREE.NearestMipmapLinearFilter;

        const characterMaterial = new THREE.MeshStandardMaterial({
          map: skinTexture,
          metalness: 0.08,
          roughness: 0.76,
        });

        characterMesh = new THREE.Mesh(geometry, characterMaterial);
        characterMesh.scale.setScalar(MODEL_SCALE);
        characterMesh.rotation.y = MODEL_BASE_ROTATION_Y + MODEL_FACING_CORRECTION;
        characterMesh.castShadow = true;
        characterMesh.receiveShadow = true;
        characterMesh.updateMorphTargets();

        characterRig = new THREE.Group();
        characterRig.rotation.y = PRESENTATION_ROTATION_Y;
        characterRig.add(characterMesh);
        scene.add(characterRig);

        const clips = geometry.animations ?? [];
        if (clips.length > 0) {
          mixer = new THREE.AnimationMixer(characterMesh);
          logHeroLoader("mixer initialized");
          await setLoadingMilestone("frames", 84);
          const idleClip = clips.find((clip) => /stand|idle/i.test(clip.name)) ?? clips[0];
          const idleAction = mixer.clipAction(idleClip);
          idleAction.play();
          mixer.update(0);
          logHeroLoader("idle action started", idleClip.name);
          await setLoadingMilestone("viewport", 90);
        }

        grassTexture.colorSpace = THREE.SRGBColorSpace;
        grassTexture.wrapS = THREE.RepeatWrapping;
        grassTexture.wrapT = THREE.RepeatWrapping;
        grassTexture.repeat.set(4, 4);
        grassTexture.anisotropy = Math.min(6, renderer?.capabilities.getMaxAnisotropy() ?? 6);

        const terrainMaterial = new THREE.MeshStandardMaterial({
          map: grassTexture,
          color: 0x465f2b,
          roughness: 0.96,
        });
        terrain = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), terrainMaterial);
        terrain.rotation.x = -Math.PI / 2;
        terrain.position.y = TERRAIN_SURFACE_Y;
        terrain.receiveShadow = true;
        scene.add(terrain);

        const groundedBounds = groundModelToFloor(characterMesh, TERRAIN_SURFACE_Y);
        const groundedCenter = groundedBounds.getCenter(new THREE.Vector3());
        controls?.target.copy(groundedCenter).add(new THREE.Vector3(0.24, 0.03, 0));
        controls?.update();
        logHeroLoader("grounding applied");
        await setLoadingMilestone("viewport", 95);

        if (SHOW_MODEL_BOUNDS) {
          boundsHelper = new THREE.BoxHelper(characterMesh, 0xff3333);
          scene.add(boundsHelper);
        }

        setSize();
        renderer?.render(scene, camera);
        logHeroLoader("first frame rendered");

        if (disposed) {
          return;
        }

        await setLoadingMilestone("ready", 100);
        await waitForMinimumLoadingScreen();

        if (disposed) {
          return;
        }

        setIsReady(true);
        onReady?.();
        safeSetFallback(false);
        animationFrame = window.requestAnimationFrame(animate);
      } catch (error) {
        if (disposed) {
          return;
        }

        console.error("[hero-loader] initialization failed", error);
        await setLoadingMilestone("error", 0);
        safeSetFallback(true);
      }
    };

    setSize();
    resizeObserver = new ResizeObserver(setSize);
    resizeObserver.observe(mount);
    window.addEventListener("resize", setSize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    void loadScene();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", setSize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver?.disconnect();
      controls?.dispose();
      mixer?.stopAllAction();
      if (characterMesh) {
        mixer?.uncacheRoot(characterMesh);
      }
      if (characterRig) {
        scene.remove(characterRig);
      }
      if (boundsHelper) {
        scene.remove(boundsHelper);
        boundsHelper.dispose();
      }
      if (characterMesh) {
        characterMesh.geometry.dispose();
        disposeMaterial(characterMesh.material);
      }
      if (terrain) {
        scene.remove(terrain);
        terrain.geometry.dispose();
        disposeMaterial(terrain.material);
      }
      skinTexture?.dispose();
      grassTexture?.dispose();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, [debugDelay, onReady, onFallbackChange]);

  return (
    <div className={styles.sceneShell} aria-hidden={hasFallback}>
      <div ref={mountRef} className={styles.mount} />
      <div className={styles.groundFade} />

      {!isReady && !hasFallback ? (
        <div className={styles.loadingLayer}>
          <div className={styles.centerStack}>
            <LoadingPlaque />
            <LoadingStatusLine message={STAGE_MESSAGES[stage]} />
          </div>
          <div className={styles.progressSlot}>
            <LoadingProgressBar progress={progress} />
          </div>
        </div>
      ) : null}

      {hasFallback ? (
        <div className={styles.errorLayer}>
          <p className={styles.fallbackMessage}>
            Interactive artifact viewer unavailable.
            <br />
            Archive metadata remains accessible.
          </p>
        </div>
      ) : null}
    </div>
  );
}
