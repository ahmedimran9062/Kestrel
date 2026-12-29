import Card from "../../ui/card/Card";
import DataTable from "../../ui/dataTable/DataTable";
import StatusBadge from "../../ui/statusBadge/StatusBadge";
import Button from "../../ui/button/Button";
import Pagination from "../../ui/pagination/Pagination";
import styles from "./AdminTable.module.css";
import { useState } from "react";
import { Link } from "react-router-dom";

const PAGE_SIZE = 8;

function getColumns(onUpdate, onDelete) {
  return [
    {
      header: "Tracking ID",
      width: "12%",
      render: (row) => <Link to={`/track/${row.id}`}>{row.id}</Link>,
    },
    { header: "Customer", key: "customer", width: "12%" },
    {
      header: "Receiver",
      width: "19%",
      render: (row) => (
        <div className={styles.stack}>
          <span className={styles.name}>{row.receiver}</span>
          <span className={styles.sub}>
            {row.from} → {row.to}
          </span>
        </div>
      ),
    },
    { header: "Service", key: "service", width: "9%" },
    {
      header: "Status",
      width: "14%",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: "Price (PKR)",
      width: "9%",
      align: "right",
      render: (row) => row.price.toLocaleString("en-US"),
    },
    { header: "Booked", key: "booked", width: "8%", muted: true },
    {
      header: "Actions",
      width: "18%",
      render: (row) => (
        <div className={styles.actions}>
          {row.status !== "Cancelled" && (
            <Button variant="row" onClick={() => onUpdate(row.id)}>
              Update
            </Button>
          )}
          <Button variant="delete" onClick={() => onDelete(row.id)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];
}

export default function AdminTable({ rows, selectedId, onUpdate, onDelete }) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PAGE_SIZE;
  const pageRows = rows.slice(start, start + PAGE_SIZE);

  return (
    <Card>
      <DataTable
        columns={getColumns(onUpdate, onDelete)}
        rows={pageRows}
        rowKey="id"
        selectedKey={selectedId}
        minWidth="1080px"
      />
      <Pagination
        current={current}
        total={rows.length}
        pageSize={PAGE_SIZE}
        onChange={setPage}
      />
    </Card>
  );
}
