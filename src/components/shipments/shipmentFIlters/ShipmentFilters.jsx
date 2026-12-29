import FormField from "../../ui/formField/FormField";
import styles from "./ShipmentFilters.module.css";

export default function ShipmentFilters({
  statuses,
  filterStatus,
  searchQuery,
  onChange,
}) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.search}>
        <svg
          className={styles.icon}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <circle cx="7" cy="7" r="4.5" />
          <path d="M10.5 10.5L14 14" />
        </svg>
        <input
          className={styles.input}
          type="search"
          name="searchQuery"
          placeholder="Tracking ID or receiver"
          value={searchQuery}
          onChange={onChange}
        />
      </div>

      <div className={styles.status}>
        <FormField
          as="select"
          name="filterStatus"
          options={["All statuses", ...statuses]}
          value={filterStatus}
          onChange={onChange}
        />
      </div>
    </div>
  );
}
