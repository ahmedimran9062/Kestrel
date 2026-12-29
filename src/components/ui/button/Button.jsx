import { Link } from "react-router-dom";
import styles from "./Button.module.css";

export default function Button({
  variant = "primary",
  size,
  to,
  className = "",
  children,
  ...rest
}) {
  const classes = [styles.button, styles[variant], styles[size], className].join(" ");

  if (to) {
    return (
      <Link className={classes} to={to} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type="button" {...rest}>
      {children}
    </button>
  );
}
