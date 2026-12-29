import Button from "../../components/ui/button/Button";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <p className={styles.code}>404</p>
      <h1 className={`page-title ${styles.title}`}>Page not found</h1>
      <p className={styles.text}>
        The page you are looking for doesn't exist or has moved.
      </p>
      <Button className={styles.button} to="/">
        Back to home
      </Button>
    </main>
  );
}
