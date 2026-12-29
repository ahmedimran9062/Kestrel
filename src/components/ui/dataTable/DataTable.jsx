import styles from "./DataTable.module.css";

export default function DataTable({ columns, rows, rowKey, selectedKey, minWidth }) {
  return (
    <div className={styles.scroll}>
      <table className={styles.table} style={{ minWidth }}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.header}
                className={column.align === "right" ? styles.right : ""}
                style={{ width: column.width }}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr key={row[rowKey]} className={row[rowKey] === selectedKey ? styles.selected : ""}>
              {columns.map((column, index) => {
                const classes = [
                  index === 0 ? styles.first : "",
                  column.align === "right" ? styles.right : "",
                  column.muted ? styles.muted : "",
                ].join(" ");

                return (
                  <td key={column.header} className={classes}>
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
