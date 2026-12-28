import { createBrowserRouter, Navigate } from "react-router";
import LoginPage from "./pages/auth/LoginPage.tsx";
import RegisterPage from "./pages/auth/RegisterPage.tsx";
import DashboardPage from "./pages/dashboard/DashboardPage.tsx";
import { ProtectedRoute } from "./components/ProtectedRoute.tsx";
import AdminPage from "./pages/admin/AdminPage.tsx";
import AdminUserPage from "./pages/admin/AdminUserPage.tsx";

export let router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: RegisterPage,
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
]);
