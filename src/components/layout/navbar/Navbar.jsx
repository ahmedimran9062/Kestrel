import { Link, NavLink } from "react-router-dom";
import Button from "../../ui/button/Button";
import styles from "./Navbar.module.css";
import { useAuth } from "../../../context/authContext/AuthContext";
import Logo from "../../ui/logo/Logo";
function linkClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}
export default function Navbar() {
  const { user, isAuthenticated } = useAuth();

  const isAdmin = user?.role === "admin";
  const displayName = user ? user.name || user.email : "";

  return (
    <header className={styles.bar}>
      <div className={styles.inner}>
        <Link className={styles.logo} to="/">
          <Logo />
        </Link>

        <nav className={styles.links}>
          <NavLink className={linkClass} to="/track">
            Track a parcel
          </NavLink>

          {isAuthenticated ? (
            <Link
              className={styles.user}
              to={isAdmin ? "/admin" : "/dashboard"}
            >
              <span className={styles.avatar}>
                {displayName.charAt(0).toUpperCase()}
              </span>
              <span className={styles.name}>{displayName}</span>
              {isAdmin && <span className={styles.tag}>Admin</span>}
            </Link>
          ) : (
            <>
              <NavLink className={linkClass} to="/login">
                Log in
              </NavLink>
              <Button size="small" to="/register">
                Register
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
