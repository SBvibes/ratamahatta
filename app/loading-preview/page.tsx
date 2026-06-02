import LoadingPlaque from "@/components/ui/LoadingPlaque";
import styles from "@/components/ui/LoadingPlaque.module.css";

export default function LoadingPreviewPage() {
  return (
    <main className={styles.screen}>
      <LoadingPlaque />
    </main>
  );
}
