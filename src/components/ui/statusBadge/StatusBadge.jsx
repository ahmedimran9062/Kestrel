import statusKey from "../../../utils/statusKey";
import styles from "./StatusBadge.module.css";

export default function StatusBadge({ status, pill = false }) {
  const classes = [
    styles.status,
    styles[statusKey(status)],
    pill ? styles.pill : "",
  ].join(" ");

  return <span className={classes}>{status}</span>;
}
