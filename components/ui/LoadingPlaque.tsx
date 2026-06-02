import Image from "next/image";

import styles from "./LoadingPlaque.module.css";

type LoadingPlaqueProps = {
  className?: string;
};

function joinClasses(...classes: Array<string | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function LoadingPlaque({ className }: LoadingPlaqueProps = {}) {
  return (
    <div className={joinClasses(styles.wrapper, className)} role="status" aria-live="polite" aria-label="Loading">
      <Image
        className={styles.image}
        src="/ui/loading-plaque.webp"
        width={1499}
        height={363}
        alt=""
        aria-hidden="true"
        loading="eager"
        unoptimized
      />
      <span className={styles.srOnly}>Loading</span>
    </div>
  );
}
