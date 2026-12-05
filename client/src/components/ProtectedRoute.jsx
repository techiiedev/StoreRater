import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingScreen from "./LoadingScreen";

export default function ProtectedRoute({ allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const dashboards = {
      admin: "/admin",
      user: "/dashboard",
      store_owner: "/owner",
    };

    return <Navigate to={dashboards[user.role] || "/login"} replace />;
  }

  return <Outlet />;
}