import styles from "./ShipmentTimeline.module.css";

export default function ShipmentTimeline({ events }) {
  return (
    <ol className={styles.timeline}>
      {events.map((event) => (
        <li key={event.time} className={styles.event}>
          <div className={styles.head}>
            <span className={styles.status}>{event.status}</span>
            <span className={styles.time}>{event.time}</span>
          </div>
          <p className={styles.note}>{event.note}</p>
        </li>
      ))}
    </ol>
  );
}
