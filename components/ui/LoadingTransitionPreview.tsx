"use client";

import { useState } from "react";

import LoadingPlaque from "./LoadingPlaque";
import LoadingProgressBar from "./LoadingProgressBar";
import LoadingStatusLine from "./LoadingStatusLine";
import styles from "./LoadingTransitionPreview.module.css";

const PREVIEW_MESSAGES = [
  "loading models/ratamahatta/ratamahatta.md2",
  "loading textures/ratamahatta.png",
  "indexing animation frames",
  "preparing viewport",
];

const PROGRESS_STEPS = [0, 25, 50, 75, 100];

export default function LoadingTransitionPreview() {
  const [progress, setProgress] = useState(25);
  const [messageIndex, setMessageIndex] = useState(0);

  const nextStatus = () => {
    setMessageIndex((currentIndex) => (currentIndex + 1) % PREVIEW_MESSAGES.length);
  };

  return (
    <main className={styles.screen}>
      <section className={styles.composition} aria-label="Loading screen preview">
        <div className={styles.centerStack}>
          <LoadingPlaque />
          <LoadingStatusLine message={PREVIEW_MESSAGES[messageIndex]} />
        </div>

        <div className={styles.progressSlot}>
          <LoadingProgressBar progress={progress} />
        </div>
      </section>

      <div className={styles.controls} aria-label="Loading preview controls">
        {PROGRESS_STEPS.map((step) => (
          <button type="button" key={step} onClick={() => setProgress(step)}>
            [ {step}% ]
          </button>
        ))}
        <button type="button" onClick={nextStatus}>
          [ NEXT STATUS ]
        </button>
      </div>
    </main>
  );
}
