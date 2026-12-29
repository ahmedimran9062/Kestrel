import Card from "../../ui/card/Card";
import Button from "../../ui/button/Button";
import styles from "./PriceSummary.module.css";

export default function PriceSummary({
  lines,
  total,
  onBook,
  isSaving,
  isBooked,
  arrival,
}) {
  return (
    <Card className={styles.card}>
      <h2 className={styles.title}>Price</h2>

      <table className={styles.table}>
        <tbody>
          {lines.map((line) => (
            <tr key={line.label}>
              <th>{line.label}</th>
              <td>{line.amount}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th>Total (PKR)</th>
            <td>{total}</td>
          </tr>
        </tfoot>
      </table>
      <p className="note">Estimated delivery: {arrival}</p>
      <div className={styles.actions}>
        <Button onClick={onBook} isLoading={isSaving} isSuccess={isBooked}>
          {isSaving ? "Booking..." : isBooked ? "Booked" : "Book shipment"}
        </Button>
        <Button variant="outline" to="/dashboard">
          Cancel
        </Button>
      </div>
    </Card>
  );
}
