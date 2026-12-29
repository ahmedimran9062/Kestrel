import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Card from "../../components/ui/card/Card";
import Button from "../../components/ui/button/Button";
import StatusBadge from "../../components/ui/statusBadge/StatusBadge";
import estimatedDelivery from "../../utils/estimatedDelivery";
import TrackingStepper from "../../components/shipments/trackingStepper/TrackingStepper";
import ShipmentTimeline from "../../components/shipments/shipmentTimeline/ShipmentTimeline";
import styles from "./Track.module.css";
import { useShipments } from "../../context/shipmentContext/ShipmentContext";
import StateMessage from "../../components/ui/stateMessage/StateMessage";
import CopyLinkButton from "../../components/shipments/copyLinkButton/CopyLinkButton";
export default function Track() {
  const { findShipment } = useShipments();
  const { trackingId } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!trackingId) return;
    findShipment(trackingId)
      .then((data) => setResult({ id: trackingId, data }))
      .catch(() => setResult({ id: trackingId, data: null }));
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [trackingId]);

  const isLoading = trackingId && result?.id !== trackingId;
  const shipment = result?.id === trackingId ? result?.data : null;

  const steps = [
    "Pending",
    "Picked up",
    "In transit",
    "Out for delivery",
    "Delivered",
  ];
  const dates = steps.map(
    (step) =>
      shipment?.events.find((e) => e.status === step)?.time.split(",")[0] || "",
  );

  function handleSubmit(event) {
    event.preventDefault();
    const id = event.target.trackingId.value.trim().toUpperCase();
    if (id) navigate(`/track/${id}`);
  }

  return (
    <main className={styles.wrap}>
      <h1 className="page-title">Track a parcel</h1>
      <form className={styles.search} onSubmit={handleSubmit} key={trackingId}>
        <input
          className={styles.input}
          name="trackingId"
          defaultValue={trackingId}
        />
        <Button
          className={styles.submit}
          size="medium"
          type="submit"
          isLoading={Boolean(isLoading)}
          aria-label="Track parcel"
        >
          {isLoading ? null : "Track parcel"}
        </Button>
      </form>

      {isLoading && <StateMessage loading />}
      {trackingId && !isLoading && !shipment && (
        <StateMessage title="No parcel found." />
      )}
      {shipment && (
        <>
          <Card>
            <div className={styles.top}>
              <div className={styles.heading}>
                <p className={styles.trackingId}>{shipment.id}</p>
                <StatusBadge status={shipment.status} pill />
              </div>
              <CopyLinkButton id={shipment.id} />
            </div>

            <dl className={styles.meta}>
              <div>
                <dt>From</dt>
                <dd>{shipment.from}</dd>
              </div>
              <div>
                <dt>To</dt>
                <dd>{shipment.to}</dd>
              </div>
              <div>
                <dt>Service</dt>
                <dd>{shipment.service}</dd>
              </div>
              <div>
                <dt>Weight</dt>
                <dd>{shipment.weight} kg</dd>
              </div>
              <div>
                <dt>Booked</dt>
                <dd>{shipment.booked}</dd>
              </div>
              <div>
                <dt>Sender</dt>
                <dd>{shipment.sender}</dd>
              </div>
              <div>
                <dt>Receiver</dt>
                <dd>{shipment.receiver}</dd>
              </div>
              {shipment.status !== "Delivered" &&
                shipment.status !== "Cancelled" && (
                  <div>
                    <dt>Estimated delivery</dt>
                    <dd>
                      {estimatedDelivery(shipment.service, shipment.createdAt)}
                    </dd>
                  </div>
                )}
            </dl>

            <TrackingStepper status={shipment.status} dates={dates} />
          </Card>

          <Card className={styles.updates}>
            <h2 className={styles.updatesTitle}>Updates</h2>
            <ShipmentTimeline events={shipment.events} />
          </Card>
        </>
      )}

      <p className="note">Contact details are hidden to protect privacy.</p>
    </main>
  );
}
