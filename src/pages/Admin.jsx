import { useState } from "react";
import AdminTable from "../components/admin/adminTable/AdminTable";
import UpdateStatusForm from "../components/admin/updateStatusForm/UpdateStatusForm";
import ConfirmDialog from "../components/ui/confirmDialog/ConfirmDialog";
import StateMessage from "../components/ui/stateMessage/StateMessage";
import { useShipments } from "../context/shipmentContext/ShipmentContext";
import SummaryCards from "../components/admin/summaryCards/SummaryCards";
export default function Admin() {
  const { shipments, isLoading, updateStatus, deleteShipment } = useShipments();
  const [selectedId, setSelectedId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [error, setError] = useState("");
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
      setSelectedId(null);
    } catch (err) {
      console.error(err);
      setError("Could not update the shipment.");
    }
  }

  async function handleDelete() {
    setError("");
    try {
      await deleteShipment(deleteId);
    } catch (err) {
      console.error(err);
      setError("Could not delete the shipment.");
    }
    setDeleteId(null);
  }

  if (isLoading) return <StateMessage loading />;

  return (
    <>
      <header>
        <h1 className="page-title">Admin panel</h1>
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
          confirmText="Delete"
          onConfirm={handleDelete}
          onClose={() => setDeleteId(null)}
        />
      )}
    </>
  );
}
