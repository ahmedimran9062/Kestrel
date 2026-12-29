import styles from "./SummaryCards.module.css";

export default function SummaryCards({ figures }) {
  return (
    <section className={styles.summary}>
      {figures.map((figure) => (
        <div key={figure.label} className={styles.figure}>
          <p className={styles.label}>{figure.label}</p>
          <p className={styles.number}>{figure.value}</p>
        </div>
      ))}
    </section>
  );
}
