import styles from "./FormSection.module.css";

export default function FormSection({ title, columns, children }) {
  const gridClass = columns === 3 ? styles.grid3 : columns === 2 ? styles.grid2 : "";

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{title}</h2>
      <div className={gridClass}>{children}</div>
    </section>
  );
}
