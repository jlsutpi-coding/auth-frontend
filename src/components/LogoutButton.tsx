import { useState } from "react";
import { logoutHandler } from "../api";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router";

const LogoutButton = () => {
  const [loading, setLoading] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleClick = async () => {
    setLoading(true);
    const res = await logoutHandler();
    setLoading(false);
    if (!res.ok) {
      console.warn("Logout failed: ", res.msg);
    }
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <button
      className=" px-2 py-3 rounded-xl bg-red-600"
      disabled={loading}
      onClick={handleClick}
    >
      {loading ? "Logging out" : "Log out"}
    </button>
  );
};

export default LogoutButton;
