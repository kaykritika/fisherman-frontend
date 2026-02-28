import styles from "./TopBar.module.css";

export function TopBar({ title }: { title: string }) {
  return (
    <header className={styles.topBar} aria-label="Page header">
      <h1 className={styles.title}>{title}</h1>
    </header>
  );
}

