import { Navigate, Outlet } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { getHomePath } from "../utils/auth";

const GuestRoute = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div>Loading</div>;

  if (user) return <Navigate to={getHomePath(user.role)} replace />;

  return <Outlet />;
};

export default GuestRoute;
