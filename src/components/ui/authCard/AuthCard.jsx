import styles from "./AuthCard.module.css";

export default function AuthCard({ title, onSubmit, error, footer, children }) {
  return (
    <main className={styles.auth}>
      <div className={styles.panel}>
        <h1 className="page-title">{title}</h1>
        <form className={styles.form} onSubmit={onSubmit} noValidate>
          {children}
          {error && <p className={styles.error}>{error}</p>}
        </form>
        <p className={styles.alt}>{footer}</p>
      </div>
    </main>
  );
}
