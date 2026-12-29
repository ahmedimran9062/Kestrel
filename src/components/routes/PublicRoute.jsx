import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/authContext/AuthContext";

export default function PublicRoute() {
  const { user, isAuthenticated } = useAuth();

  if (isAuthenticated) {
    const home = user.role === "admin" ? "/admin" : "/dashboard";
    return <Navigate to={home} replace />;
  }

  return <Outlet />;
}
