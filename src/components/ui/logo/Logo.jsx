import styles from "./Logo.module.css";

export default function Logo() {
  return (
    <span className={styles.logo}>
      <svg className={styles.mark} viewBox="4 6 41 36" fill="currentColor">
        <path d="M13 8H45L40 16H8ZM9 20H36L31 28H4ZM12 32H27L22 40H7Z" />
      </svg>
      Kestrel
    </span>
  );
}
