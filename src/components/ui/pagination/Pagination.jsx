import styles from "./Pagination.module.css";

export default function Pagination({ current, total, pageSize, onChange }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const first = total === 0 ? 0 : (current - 1) * pageSize + 1;
  const last = Math.min(current * pageSize, total);

  const pages = [];
  for (let number = 1; number <= totalPages; number++) {
    pages.push(number);
  }

  return (
    <div className={styles.pagination}>
      <span>
        Showing {first} to {last} of {total} shipments
      </span>

      <div className={styles.buttons}>
        <button
          className={styles.page}
          type="button"
          disabled={current === 1}
          onClick={() => onChange(current - 1)}
        >
          Previous
        </button>

        {pages.map((number) => (
          <button
            key={number}
            className={
              number === current
                ? `${styles.page} ${styles.active}`
                : styles.page
            }
            type="button"
            onClick={() => onChange(number)}
          >
            {number}
          </button>
        ))}

        <button
          className={styles.page}
          type="button"
          disabled={current === totalPages}
          onClick={() => onChange(current + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
