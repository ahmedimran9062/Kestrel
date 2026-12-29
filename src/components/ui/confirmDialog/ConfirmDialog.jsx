// oxlint-disable jsx-a11y/click-events-have-key-events jsx-a11y/no-static-element-interactions
import Button from "../button/Button";
import styles from "./ConfirmDialog.module.css";
import { useEffect } from "react";

export default function ConfirmDialog({
  title,
  message,
  confirmText = "Confirm",
  closeText = "Go back",
  isBusy = false,
  onConfirm,
  onClose,
}) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);
  return (
    <div className={`${styles.overlay} fade-in`} onClick={onClose}>
      <div
        className={styles.dialog}
        onClick={(event) => event.stopPropagation()}
      >
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.message}>{message}</p>

        <div className={styles.buttons}>
          <Button variant="outline" onClick={onClose} disabled={isBusy}>
            {closeText}
          </Button>
          <Button onClick={onConfirm} isLoading={isBusy}>
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
}
