import styles from "./LoadingStatusLine.module.css";

type LoadingStatusLineProps = {
  message: string;
};

export default function LoadingStatusLine({ message }: LoadingStatusLineProps) {
  return (
    <p className={styles.status} aria-live="polite" aria-atomic="true">
      {message}
    </p>
  );
}
