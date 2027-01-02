import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { validateRegister } from "../../validators/auth.validator";
import { registerHandler } from "../../api";

const RegisterPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const nav = useNavigate();
  const onSubmitHandler = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = validateRegister({
      username,
      email,
      password,
      confirmPassword,
      displayName,
    });
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const res = await registerHandler(result.data);
      if (!res.ok) {
        setErrors({ form: res.msg });
        return;
      }
      nav("/login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mt-10 px-4">
      <h2 className="mb-6 text-2xl font-semibold">Register</h2>

      {errors.form && (
        <p className="mb-4 text-sm text-red-600" role="alert">
          {errors.form}
        </p>
      )}

      <form
        onSubmit={onSubmitHandler}
        noValidate
        className="flex flex-col gap-4"
      >
        <input
          name="username"
          type="text"
          value={username}
          autoComplete="username"
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          className="border border-black w-full p-2"
        />
        {errors.username && (
          <p className="text-sm text-red-600" role="alert">
            {errors.username}
          </p>
        )}
        <input
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="border border-black w-full p-2"
        />
        {errors.email && (
          <p className="text-sm text-red-600" role="alert">
            {errors.email}
          </p>
        )}
        <input
          name="displayName"
          type="text"
          autoComplete="name"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="Display name"
          className="border border-black w-full p-2"
        />
        {errors.displayName && (
          <p className="text-sm text-red-600" role="alert">
            {errors.displayName}
          </p>
        )}
        <input
          name="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="border border-black w-full p-2"
        />
        {errors.password && (
          <p className="text-sm text-red-600" role="alert">
            {errors.password}
          </p>
        )}

        <input
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="ConfirmPassword"
          className="border border-black w-full p-2"
        />
        {errors.confirmPassword && (
          <p className="text-sm text-red-600" role="alert">
            {errors.confirmPassword}
          </p>
        )}
        <Link to="/login" className="text-blue-500 hover:underline">
          Already have an account? Login
        </Link>
        <button
          type="submit"
          disabled={loading}
          className="cursor-pointer hover:bg-red-600 disabled:opacity-50 bg-black text-white p-2.5 w-full"
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;
