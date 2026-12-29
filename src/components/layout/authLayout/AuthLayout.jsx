import { Link, Outlet } from "react-router-dom";
import styles from "./AuthLayout.module.css";

export default function AuthLayout() {
  return (
    <div className={styles.layout}>
      <aside className={styles.brand}>
        <Link className={styles.logo} to="/">
          Kestrel
        </Link>
        <p className={styles.tagline}>Book a parcel. Follow it to the door.</p>
      </aside>

      <div className={styles.content}>
        <Outlet />
      </div>
    </div>
  );
}
