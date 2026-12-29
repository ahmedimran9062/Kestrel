import styles from "./DeliveryOptions.module.css";

export default function DeliveryOptions({ options, value, onChange }) {
  return (
    <div className={styles.options}>
      {options.map((option) => (
        <label key={option.value} className={styles.option}>
          <input
            type="radio"
            name="service"
            value={option.value}
            checked={option.value === value}
            onChange={onChange}
          />
          <span className={styles.text}>
            <span className={styles.name}>{option.name}</span>
            <span className={styles.note}>{option.note}</span>
          </span>
          <span className={styles.price}>{option.price}</span>
        </label>
      ))}
    </div>
  );
}
