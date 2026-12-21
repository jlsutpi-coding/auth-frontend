import { createBrowserRouter } from "react-router";
import App from "./App.tsx";
import LoginPage from "./pages/LoginPage.tsx";

export let router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
]);
