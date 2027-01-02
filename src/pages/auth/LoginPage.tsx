import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";

import { loginHandler } from "../../api";
import { validateLogin } from "../../validators/auth.validator";
import { Link } from "react-router";

const LoginPage = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    const result = validateLogin({
      identifier: identifier,
      password: password,
    });

    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setLoading(true);
    try {
      const response = await loginHandler({
        identifier: result.data.identifier,
        password: result.data.password,
      });
      if (!response.ok) {
        setErrors({ form: response.msg });
        return;
      }

      login(response.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mt-10 px-4">
      <h2 className="mb-6 text-2xl font-semibold">Login</h2>

      {errors.form && (
        <p className="mb-4 text-sm text-red-600" role="alert">
          {errors.form}
        </p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          name="identifier"
          type="text"
          autoComplete="username"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="Username or Email"
          className="border border-black w-full p-2"
        />
        {errors.identifier && (
          <p className="text-sm text-red-600" role="alert">
            {errors.identifier}
          </p>
        )}

        <input
          type="password"
          id="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          name="password"
          placeholder="Password"
          className="border border-black w-full p-2"
        />
        {errors.password && (
          <p className="text-sm text-red-600" role="alert">
            {errors.password}
          </p>
        )}
        <Link to="/register" className="text-blue-500 hover:underline">
          Don't have an account? Register
        </Link>
        <button
          type="submit"
          disabled={loading}
          className="cursor-pointer hover:bg-red-600 disabled:opacity-50 bg-black text-white p-2.5 w-full"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
