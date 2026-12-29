import styles from "./StateMessage.module.css";

export default function StateMessage({
  title,
  text,
  loading = false,
  fullPage = false,
}) {
  return (
    <div className={fullPage ? `${styles.state} ${styles.full}` : styles.state}>
      {loading && (
        <div className={styles.track}>
          <span className={styles.bar} />
        </div>
      )}
      {title && <p>{title}</p>}
      {text && <p className="note">{text}</p>}
    </div>
  );
}
