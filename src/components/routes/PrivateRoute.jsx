import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/authContext/AuthContext";
import StateMessage from "../ui/stateMessage/StateMessage";

export default function PrivateRoute({ adminOnly = false }) {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <StateMessage loading fullPage />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
