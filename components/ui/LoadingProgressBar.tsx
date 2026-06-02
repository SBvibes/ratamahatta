import type { CSSProperties } from "react";

import styles from "./LoadingProgressBar.module.css";

type LoadingProgressBarProps = {
  progress: number;
};

function clampProgress(progress: number) {
  return Math.min(100, Math.max(0, progress));
}

export default function LoadingProgressBar({ progress }: LoadingProgressBarProps) {
  const clampedProgress = clampProgress(progress);
  const progressStyle = { "--progress": `${clampedProgress}%` } as CSSProperties;

  return (
    <div
      className={styles.frame}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clampedProgress}
      aria-label="Loading progress"
      style={progressStyle}
    >
      <div className={styles.track}>
        <div className={styles.fill} />
      </div>
    </div>
  );
}
