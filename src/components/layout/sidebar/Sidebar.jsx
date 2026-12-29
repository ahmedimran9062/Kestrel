import { NavLink, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../../context/authContext/AuthContext";
import styles from "./Sidebar.module.css";
import Logo from "../../ui/logo/Logo";
import { useState } from "react";
import ConfirmDialog from "../../ui/confirmDialog/ConfirmDialog";

const icons = {
  admin: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  list: "M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10",
  add: "M12 5v14M5 12h14",
  logout: "M10 4H5v16h5M15 8l4 4-4 4M19 12H9",
};

function Icon({ name }) {
  return (
    <svg
      className={styles.icon}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}

function linkClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function Sidebar() {
  const [isConfirming, setIsConfirming] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isAdmin = user?.role === "admin";
  const userName = user?.name || "Guest";

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <>
      <aside className={styles.sidebar}>
        <Link to={"/"} className={styles.brand}>
          <Logo />
        </Link>

        <nav className={styles.nav}>
          {isAdmin && (
            <NavLink className={linkClass} to="/admin">
              <Icon name="admin" />
              Admin panel
            </NavLink>
          )}
          <NavLink className={linkClass} to="/dashboard" end>
            <Icon name="list" />
            My shipments
          </NavLink>
          <NavLink className={linkClass} to="/dashboard/new">
            <Icon name="add" />
            New shipment
          </NavLink>
        </nav>

        <div className={styles.user}>
          <div className={styles.userRow}>
            <span className={styles.avatar}>{userName.charAt(0)}</span>
            <div>
              <p className={styles.userName}>{userName}</p>
              <p className="note">{isAdmin ? "Admin" : "Customer"}</p>
            </div>
          </div>
          <button
            className={styles.logout}
            type="button"
            onClick={() => setIsConfirming(true)}
          >
            <Icon name="logout" />
            Log out
          </button>
        </div>
      </aside>
      {isConfirming && (
        <ConfirmDialog
          title="Log out?"
          message="You will need to log in again to see your shipments."
          confirmText="Log out"
          closeText="Stay"
          onConfirm={handleLogout}
          onClose={() => setIsConfirming(false)}
        />
      )}
    </>
  );
}
