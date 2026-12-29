import { useState } from "react";
import { Link } from "react-router-dom";
import AdminTable from "../../components/admin/adminTable/AdminTable";
import UpdateStatusForm from "../../components/admin/updateStatusForm/UpdateStatusForm";
import ConfirmDialog from "../../components/ui/confirmDialog/ConfirmDialog";
import StateMessage from "../../components/ui/stateMessage/StateMessage";
import { useShipments } from "../../context/shipmentContext/ShipmentContext";
import SummaryCards from "../../components/admin/summaryCards/SummaryCards";
import styles from "./Admin.module.css";
export default function Admin() {
  const { shipments, isLoading, updateStatus, deleteShipment } = useShipments();
  const [selectedId, setSelectedId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [error, setError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const selected = shipments.find((s) => s.id === selectedId);
  const count = (status) => shipments.filter((s) => s.status === status).length;
  const revenue = shipments
    .filter((s) => s.status !== "Cancelled")
    .reduce((sum, s) => sum + s.price, 0);

  const figures = [
    { label: "Total", value: shipments.length },
    { label: "Pending", value: count("Pending") },
    { label: "In transit", value: count("In transit") },
    { label: "Delivered", value: count("Delivered") },
    { label: "Revenue", value: `PKR ${revenue.toLocaleString("en-US")}` },
  ];

  async function handleSave(status, note) {
    setError("");
    try {
      await updateStatus(selectedId, status, note);
      return true;
    } catch (err) {
      console.error(err);
      setError("Could not update the shipment.");
      return false;
    }
  }

  async function handleDelete() {
    setError("");
    setIsDeleting(true);
    try {
      await deleteShipment(deleteId);
    } catch (err) {
      console.error(err);
      setError("Could not delete the shipment.");
    }
    setIsDeleting(false);
    setDeleteId(null);
  }

  if (isLoading) return <StateMessage loading title="Loading shipments" />;

  return (
    <>
      <header>
        <h1 className={styles.pageTitle}>
          <span className={styles.titleText}>Admin panel</span>
          <Link
            to="/"
            className={styles.titleLink}
            aria-label="Go to home page"
          >
            <svg
              className={styles.titleSvg}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 265 44"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M13 8H45L40 16H8ZM9 20H36L31 28H4ZM12 32H27L22 40H7Z"
                transform="translate(0, -2)"
              />
              <text
                x="56"
                y="31"
                fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
                fontSize="25"
                fontWeight="700"
                letterSpacing="-0.02em"
              >
                Kestrel
              </text>
              <polygon points="154,11 157,11 149,33 146,33" opacity="0.3" />
              <text
                x="166"
                y="28"
                fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
                fontSize="11.5"
                fontWeight="600"
                letterSpacing="0.1em"
                opacity="0.7"
              >
                ADMIN PANEL
              </text>
            </svg>
          </Link>
        </h1>
      </header>

      <SummaryCards figures={figures} />
      {error && <p className="note">{error}</p>}

      {shipments.length === 0 ? (
        <StateMessage title="No shipments yet." />
      ) : (
        <AdminTable
          rows={shipments}
          selectedId={selectedId}
          onUpdate={setSelectedId}
          onDelete={setDeleteId}
        />
      )}

      {selected && (
        <UpdateStatusForm
          key={selected.id}
          shipment={selected}
          onSave={handleSave}
          onClose={() => setSelectedId(null)}
        />
      )}

      {deleteId && (
        <ConfirmDialog
          title="Delete this shipment?"
          message={`${deleteId} will be removed for good.`}
          confirmText={isDeleting ? "Deleting..." : "Delete"}
          isBusy={isDeleting}
          onConfirm={handleDelete}
          onClose={() => setDeleteId(null)}
        />
      )}
    </>
  );
}
