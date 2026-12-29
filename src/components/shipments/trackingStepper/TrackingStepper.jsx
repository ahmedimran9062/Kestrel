import styles from "./TrackingStepper.module.css";

const labels = ["Pending", "Picked up", "In transit", "Out for delivery", "Delivered"];

export default function TrackingStepper({ status, dates }) {
  const currentIndex = labels.indexOf(status);

  return (
    <ol className={styles.stepper}>
      {labels.map((label, index) => {
        let stepClass = styles.step;
        if (index < currentIndex) stepClass = `${styles.step} ${styles.done}`;
        if (index === currentIndex) stepClass = `${styles.step} ${styles.current}`;

        return (
          <li key={label} className={stepClass}>
            <span className={styles.dot}>
              {index < currentIndex && (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 7.5l2.5 2.5L11 4.5" />
                </svg>
              )}
            </span>
            <span className={styles.label}>{label}</span>
            <span className={styles.date}>{dates[index]}</span>
          </li>
        );
      })}
    </ol>
  );
}
