"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import RatamahattaHeroScene from "@/components/three/RatamahattaHeroScene";
import TextType from "@/components/ui/TextType";

import styles from "./HeroSection.module.css";

const METADATA_TEXT = "ARCHIVE OBJECT: RATAMAHATTA\nFORMAT: MD2\nERA: QUAKE-ERA COMMUNITY MODDING";
const TITLE_TEXT = "RATAMAHATTA";
const SUBTITLE_TEXT = "INTERACTIVE MD2 ARTIFACT STUDY";
const BODY_TEXT = "A legacy character model\nreconstructed in the browser.";
const TITLE_REVEAL_DURATION_MS = 340;
const CONTROLS_REVEAL_DURATION_MS = 260;

type HeroRevealPhase = "idle" | "metadata" | "title" | "subtitle" | "description" | "controls" | "complete";

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return prefersReducedMotion;
}

export default function HeroSection() {
  const [hasFallback, setHasFallback] = useState(false);
  const [isSceneReady, setIsSceneReady] = useState(false);
  const [revealPhase, setRevealPhase] = useState<HeroRevealPhase>("idle");
  const prefersReducedMotion = usePrefersReducedMotion();
  const debugDelay = useMemo(() => {
    if (typeof window === "undefined" || process.env.NODE_ENV !== "development") {
      return false;
    }

    return new URLSearchParams(window.location.search).get("debugDelay") === "1";
  }, []);

  const handleInspect = useCallback(() => {
    document.getElementById("hero")?.focus({ preventScroll: true });
  }, []);

  const handleSceneReady = useCallback(() => {
    if (process.env.NODE_ENV === "development") {
      console.log("[hero-loader] parent ready callback fired");
    }

    setIsSceneReady(true);
    setRevealPhase(prefersReducedMotion ? "complete" : "metadata");
  }, [prefersReducedMotion]);

  const completeMetadata = useCallback(() => setRevealPhase("title"), []);
  const completeSubtitle = useCallback(() => setRevealPhase("description"), []);
  const completeDescription = useCallback(() => setRevealPhase("controls"), []);

  useEffect(() => {
    if (revealPhase !== "title") {
      return;
    }

    const timeout = window.setTimeout(() => setRevealPhase("subtitle"), TITLE_REVEAL_DURATION_MS);

    return () => window.clearTimeout(timeout);
  }, [revealPhase]);

  useEffect(() => {
    if (revealPhase !== "controls") {
      return;
    }

    const timeout = window.setTimeout(() => setRevealPhase("complete"), CONTROLS_REVEAL_DURATION_MS);

    return () => window.clearTimeout(timeout);
  }, [revealPhase]);

  const shouldShowFinalText = revealPhase === "complete" || hasFallback || prefersReducedMotion;
  const shouldRevealControls = revealPhase === "controls" || revealPhase === "complete" || prefersReducedMotion;

  return (
    <section
      id="hero"
      className={styles.hero}
      data-scene-ready={isSceneReady}
      tabIndex={-1}
      aria-labelledby="hero-title"
    >
      <RatamahattaHeroScene debugDelay={debugDelay} onReady={handleSceneReady} onFallbackChange={setHasFallback} />

      <div className={styles.content}>
        <div className={styles.copy}>
          <div className={styles.accessibleCopy} aria-hidden={false}>
            <p>ARCHIVE OBJECT: RATAMAHATTA</p>
            <p>FORMAT: MD2</p>
            <p>ERA: QUAKE-ERA COMMUNITY MODDING</p>
            <p>RATAMAHATTA</p>
            <p>INTERACTIVE MD2 ARTIFACT STUDY</p>
            <p>A legacy character model reconstructed in the browser.</p>
          </div>

          {shouldShowFinalText || ["title", "subtitle", "description", "controls"].includes(revealPhase) ? (
            <div className={styles.metadata} aria-hidden="true">
              {METADATA_TEXT}
            </div>
          ) : null}

          {revealPhase === "metadata" ? (
            <TextType
              key="metadata"
              text={METADATA_TEXT}
              className={styles.metadata}
              typingSpeed={14}
              variableSpeed={{ min: 8, max: 20 }}
              onComplete={completeMetadata}
              ariaHidden
            />
          ) : null}

          <h1
            id="hero-title"
            className={styles.title}
            data-visible={shouldShowFinalText || ["title", "subtitle", "description", "controls"].includes(revealPhase)}
            aria-hidden="true"
          >
            {TITLE_TEXT}
          </h1>

          {shouldShowFinalText || ["description", "controls"].includes(revealPhase) ? (
            <p className={styles.subtitle} aria-hidden="true">
              {SUBTITLE_TEXT}
            </p>
          ) : null}

          {revealPhase === "subtitle" ? (
            <TextType
              key="subtitle"
              text={SUBTITLE_TEXT}
              as="p"
              className={styles.subtitle}
              typingSpeed={18}
              variableSpeed={{ min: 12, max: 24 }}
              onComplete={completeSubtitle}
              ariaHidden
            />
          ) : null}

          {shouldShowFinalText || revealPhase === "controls" ? (
            <p className={styles.description} aria-hidden="true">
              {BODY_TEXT}
            </p>
          ) : null}

          {revealPhase === "description" ? (
            <TextType
              key="description"
              text={BODY_TEXT}
              as="p"
              className={styles.description}
              typingSpeed={20}
              variableSpeed={{ min: 14, max: 28 }}
              onComplete={completeDescription}
              ariaHidden
            />
          ) : null}

          <button
            className={styles.cta}
            data-visible={shouldRevealControls || hasFallback}
            type="button"
            onClick={handleInspect}
          >
            [ INSPECT ARTIFACT ]
          </button>

          {hasFallback ? (
            <p className={styles.fallbackNote}>
              Interactive artifact viewer unavailable. Archive metadata remains accessible.
            </p>
          ) : null}
        </div>
      </div>

      <div className={styles.dragHint} data-visible={shouldRevealControls}>
        DRAG TO INSPECT
      </div>
      <div className={styles.scrollCue} data-visible={shouldRevealControls}>
        SCROLL TO EXPLORE
      </div>
    </section>
  );
}
