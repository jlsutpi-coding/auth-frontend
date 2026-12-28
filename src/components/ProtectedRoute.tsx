import { Navigate, Outlet } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { type UserRole } from "../schemas/auth.schema";

interface ProtectedRouteProps {
  allowedRole?: UserRole[];
}

export const ProtectedRoute = ({ allowedRole }: ProtectedRouteProps) => {
  const { user, isLoading } = useAuth();

  // 1. check Loading state and wait
  if (isLoading) return <div>Checking session...</div>;

  // 2. Not logged in -> go to login
  if (!user) {
    return <Navigate to={"/login"} replace />;
  }

  // 3. Check if the user's role is in the allowRoles list
  if (allowedRole && !allowedRole.includes(user.role)) {
    return (
      <Navigate to={user.role === "ADMIN" ? "/admin" : "/dashboard"} replace />
    );
  }

  return <Outlet />;
};
