import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../sidebar/Sidebar";
import styles from "./AppLayout.module.css";

export default function AppLayout({ role }) {
  const { pathname } = useLocation();

  return (
    <div className={styles.shell}>
      <Sidebar role={role} />
      <main key={pathname} className={`${styles.content} fade-in`}>
        <Outlet />
      </main>
    </div>
  );
}
