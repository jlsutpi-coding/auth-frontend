import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";

import { loginHandler } from "../../api";
import { useNavigate } from "react-router";
import { validateLogin } from "../../validators/auth.validator";

const LoginPage = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  const navigate = useNavigate();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const result = validateLogin({
      identifier: identifier,
      password: password,
    });

    if (!result.success) {
      setError(result.errors.message);
      return;
    }

    setLoading(true);
    try {
      const response = await loginHandler({
        identifier: result.data.identifier,
        password: result.data.password,
      });
      if (!response.ok) {
        setError(response.msg);
        return;
      }

      login(response.data);

      navigate(response.data.role === "ADMIN" ? "/admin" : "/dashboard", {
        replace: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mt-10 px-4">
      <h2 className="mb-6 text-2xl font-semibold">Login</h2>

      {error && (
        <p className="mb-4 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          name="identifier"
          type="text"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          required
          placeholder="Username or Email"
          className="border border-black w-full p-2"
        />

        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="Password"
          className="border border-black w-full p-2"
        />

        <button
          type="submit"
          disabled={loading}
          className="cursor-pointer hover:bg-red-600 disabled:opacity-50 bg-black text-white p-2.5 w-full"
        >
          {loading ? "Signing in..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
