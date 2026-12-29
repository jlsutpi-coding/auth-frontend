import { createBrowserRouter, Navigate } from "react-router";
import LoginPage from "./pages/auth/LoginPage.tsx";
import RegisterPage from "./pages/auth/RegisterPage.tsx";
import DashboardPage from "./pages/dashboard/DashboardPage.tsx";
import { ProtectedRoute } from "./components/ProtectedRoute.tsx";
import AdminPage from "./pages/admin/AdminPage.tsx";
import AdminUserPage from "./pages/admin/AdminUserPage.tsx";
import GuestRoute from "./components/GuestRoute.tsx";

export const router = createBrowserRouter([
  {
    element: <GuestRoute />,
    children: [
      {
        path: "/",
        element: <Navigate to={"/login"} replace />,
      },
      {
        path: "/login",
        Component: LoginPage,
      },
      {
        path: "/register",
        Component: RegisterPage,
      },
    ],
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        Component: DashboardPage,
      },
    ],
  },
  {
    element: <ProtectedRoute allowedRole={["ADMIN"]} />,
    children: [
      {
        path: "/admin",
        Component: AdminPage,
      },
      {
        path: "/admin/user",
        Component: AdminUserPage,
      },
    ],
  },
  {
    path: "/forbidden",
    element: <div>403 - You do not have access to this page.</div>,
  },
]);
