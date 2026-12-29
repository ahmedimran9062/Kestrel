import styles from "./SummaryCards.module.css";

const icons = {
  Revenue: (
    <>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  Total: <path d="M12 3l9 5v8l-9 5-9-5V8zM3 8l9 5 9-5M12 13v8" />,
  Pending: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  "In transit": (
    <>
      <path d="M5 17H3V6h11v11H9M14 10h4l3 3v4h-2M14 17h1" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </>
  ),
  Delivered: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12l3 3 5-6" />
    </>
  ),
};

const tones = {
  Revenue: styles.revenue,
  Pending: styles.pending,
  "In transit": styles.transit,
  Delivered: styles.delivered,
};

export default function SummaryCards({ figures }) {
  return (
    <section className={styles.summary}>
      {figures.map((figure) => (
        <div
          key={figure.label}
          className={`${styles.figure} ${tones[figure.label] || ""}`}
        >
          <div className={styles.head}>
            <p className={styles.label}>{figure.label}</p>
            <svg
              className={styles.icon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {icons[figure.label]}
            </svg>
          </div>
          <p className={styles.number}>{figure.value}</p>
        </div>
      ))}
    </section>
  );
}
