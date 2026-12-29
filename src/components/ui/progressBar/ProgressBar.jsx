import statusKey from "../../../utils/statusKey";
import styles from "./ProgressBar.module.css";

export default function ProgressBar({ status }) {
  return (
    <span className={`${styles.bar} ${styles[statusKey(status)]}`}>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </span>
  );
}
