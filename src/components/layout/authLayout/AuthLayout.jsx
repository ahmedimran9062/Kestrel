import { Link, Outlet } from "react-router-dom";
import styles from "./AuthLayout.module.css";
import Logo from "../../ui/logo/Logo";

export default function AuthLayout() {
  return (
    <div className={styles.layout}>
      <aside className={styles.brand}>
        <Link className={styles.logo} to="/">
          <Logo />
        </Link>
        <p className={styles.tagline}>Book a parcel. Follow it to the door.</p>
      </aside>

      <div className={styles.content}>
        <Outlet />
      </div>
    </div>
  );
}
