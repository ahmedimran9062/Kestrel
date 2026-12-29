import { useState } from "react";
import Button from "../../components/ui/button/Button";
import ShipmentFilters from "../../components/shipments/shipmentFIlters/ShipmentFilters";
import ShipmentTable from "../../components/shipments/shipmentTable/ShipmentTable";
import { useAuth } from "../../context/authContext/AuthContext";
import { useShipments } from "../../context/shipmentContext/ShipmentContext";
import styles from "./Dashboard.module.css";
import { allStatuses } from "../../data/options";
import ConfirmDialog from "../../components/ui/confirmDialog/ConfirmDialog";
import StateMessage from "../../components/ui/stateMessage/StateMessage";

export default function Dashboard() {
  const { user } = useAuth();
  const {
    shipments,
    isLoading,
    filterStatus,
    searchQuery,
    setFilter,
    cancelShipment,
  } = useShipments();
  const myShipments = shipments.filter(
    (shipment) => shipment.customerId === user.uid,
  );

  const statusesPresent = allStatuses.filter((status) =>
    myShipments.some((shipment) => shipment.status === status),
  );
  const activeFilter = statusesPresent.includes(filterStatus)
    ? filterStatus
    : "All statuses";
  const search = searchQuery.trim().toLowerCase();

  const visibleShipments = myShipments.filter((shipment) => {
    const matchesStatus =
      activeFilter === "All statuses" || shipment.status === activeFilter;
    const matchesSearch =
      !search ||
      shipment.id.toLowerCase().includes(search) ||
      shipment.receiver.toLowerCase().includes(search);

    return matchesStatus && matchesSearch;
  });

  function handleFilterChange(event) {
    setFilter({ [event.target.name]: event.target.value });
  }
  const [actionError, setActionError] = useState("");

  const [cancelTarget, setCancelTarget] = useState(null);
  const [isCancelling, setIsCancelling] = useState(false);

  async function handleConfirmCancel() {
    setIsCancelling(true);
    setActionError("");

    try {
      await cancelShipment(cancelTarget);
    } catch (err) {
      console.error(err);
      setActionError("Could not cancel the shipment. Please try again.");
    }

    setIsCancelling(false);
    setCancelTarget(null);
  }
  let content;

  if (isLoading) {
    content = <StateMessage loading title="Loading shipments" />;
  } else if (myShipments.length === 0) {
    content = (
      <StateMessage
        title="You have no shipments yet."
        text="Use the New shipment button to book your first one."
      />
    );
  } else if (visibleShipments.length === 0) {
    content = <StateMessage title="No shipments match your search." />;
  } else {
    content = (
      <ShipmentTable rows={visibleShipments} onCancel={setCancelTarget} />
    );
  }

  return (
    <>
      <header className={styles.header}>
        <h1 className="page-title">My shipments</h1>
        <Button to="/dashboard/new">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M8 3v10M3 8h10" />
          </svg>
          New shipment
        </Button>
      </header>

      {myShipments.length > 1 && (
        <ShipmentFilters
          statuses={statusesPresent}
          filterStatus={activeFilter}
          searchQuery={searchQuery}
          onChange={handleFilterChange}
        />
      )}
      {actionError && <p className={styles.error}>{actionError}</p>}
      {content}
      {cancelTarget && (
        <ConfirmDialog
          title="Cancel this shipment?"
          message={`${cancelTarget} will be cancelled. This can't be undone.`}
          confirmText={isCancelling ? "Cancelling..." : "Yes, cancel it"}
          closeText="Keep it"
          isBusy={isCancelling}
          onConfirm={handleConfirmCancel}
          onClose={() => setCancelTarget(null)}
        />
      )}
    </>
  );
}
