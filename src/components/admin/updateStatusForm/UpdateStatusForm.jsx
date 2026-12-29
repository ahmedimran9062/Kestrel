import { useState } from "react";
import Card from "../../ui/card/Card";
import FormField from "../../ui/formField/FormField";
import Button from "../../ui/button/Button";
import { statusOptions, statusNotes } from "../../../data/options";
import styles from "./UpdateStatusForm.module.css";

export default function UpdateStatusForm({ shipment, onSave, onClose }) {
  const [values, setValues] = useState({
    status: shipment.status,
    note: statusNotes[shipment.status] || "",
  });
  const [isSaving, setIsSaving] = useState(false);
  function handleChange(event) {
    const { name, value } = event.target;

    if (name === "status") {
      setValues({ status: value, note: statusNotes[value] });
    } else {
      setValues({ ...values, [name]: value });
    }
  }
  async function handleSubmit(event) {
    event.preventDefault();
    setIsSaving(true);
    await onSave(values.status, values.note);
    setIsSaving(false);
  }

  return (
    <Card className={styles.card}>
      <div>
        <h2 className={styles.title}>Update status</h2>
        <p className="note">
          {shipment.id} · {shipment.receiver} · {shipment.from} → {shipment.to}
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.status}>
          <FormField
            as="select"
            name="status"
            label="New status"
            options={statusOptions}
            value={values.status}
            onChange={handleChange}
          />
        </div>

        <div className={styles.note}>
          <FormField
            name="note"
            label="Short note"
            value={values.note}
            onChange={handleChange}
          />
        </div>

        <div className={styles.buttons}>
          <Button type="submit" disabled={isSaving}>
            {isSaving ? "Saving..." : "Save update"}
          </Button>
          <Button variant="outline" onClick={onClose} disabled={isSaving}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}
