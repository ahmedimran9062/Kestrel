import { Link } from "react-router-dom";
import styles from "./Button.module.css";

export default function Button({
  variant = "primary",
  size,
  to,
  className = "",
  isLoading = false,
  disabled = false,
  isSuccess = false,
  children,
  ...rest
}) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    isLoading ? styles.loading : "",
    isSuccess ? styles.success : "",
    className,
  ].join(" ");

  if (to) {
    return (
      <Link className={classes} to={to} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      type="button"
      disabled={disabled || isLoading || isSuccess}
      {...rest}
    >
      {isLoading && <span className={styles.spinner} />}
      {isSuccess && <span className={styles.tick} />}
      {children}
    </button>
  );
}
