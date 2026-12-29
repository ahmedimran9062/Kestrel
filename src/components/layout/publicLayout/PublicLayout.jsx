import { Outlet } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import styles from "./PublicLayout.module.css";

export default function PublicLayout() {
  return (
    <div className={styles.page}>
      <Navbar />
      <Outlet />
    </div>
  );
}
