import { Link } from "react-router-dom";
import Card from "../../ui/card/Card";
import DataTable from "../../ui/dataTable/DataTable";
import StatusBadge from "../../ui/statusBadge/StatusBadge";
import ProgressBar from "../../ui/progressBar/ProgressBar";
import Button from "../../ui/button/Button";
import Pagination from "../../ui/pagination/Pagination";
import styles from "./ShipmentTable.module.css";

import { useState } from "react";

const PAGE_SIZE = 8;

function getColumns(onCancel) {
  return [
    {
      header: "Tracking ID",
      width: "12%",
      render: (row) => <Link to={`/track/${row.id}`}>{row.id}</Link>,
    },
    {
      header: "Receiver",
      width: "16%",
      render: (row) => <span className={styles.name}>{row.receiver}</span>,
    },
    {
      header: "Route",
      width: "20%",
      render: (row) => (
        <div className={styles.route}>
          <ProgressBar status={row.status} />
          <span className={styles.routeText}>
            {row.from} → {row.to}
          </span>
        </div>
      ),
    },
    { header: "Service", key: "service", width: "10%" },
    {
      header: "Status",
      width: "15%",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: "Price (PKR)",
      width: "10%",
      align: "right",
      render: (row) => row.price.toLocaleString("en-US"),
    },
    { header: "Booked", key: "booked", width: "9%", muted: true },
    {
      header: "Action",
      width: "8%",
      render: (row) =>
        row.status === "Pending" ? (
          <Button variant="row" onClick={() => onCancel(row.id)}>
            Cancel
          </Button>
        ) : null,
    },
  ];
}

export default function ShipmentTable({ rows, onCancel }) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PAGE_SIZE;
  const pageRows = rows.slice(start, start + PAGE_SIZE);

  return (
    <Card>
      <DataTable
        columns={getColumns(onCancel)}
        rows={pageRows}
        rowKey="id"
        minWidth="1000px"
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
