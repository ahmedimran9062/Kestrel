import { Outlet } from "react-router-dom";
import Sidebar from "../sidebar/Sidebar";
import styles from "./AppLayout.module.css";

export default function AppLayout({ role }) {
  return (
    <div className={styles.shell}>
      <Sidebar role={role} />
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
