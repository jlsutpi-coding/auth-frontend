import { useState } from "react";
import { useNavigate } from "react-router";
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

  const FieldError = ({ msg }: { msg?: string }) => {
    return msg ? <p className="text-sm text-red-600">{msg} </p> : null;
  };

  return (
    <div className="w-full max-w-md mx-auto mt-10 px-4">
      <h2 className="mb-6 text-2xl font-semibold">Register</h2>

      {errors.form && (
        <p className="mb-4 text-sm text-red-600" role="alert">
          {errors.form}
        </p>
      )}

      <form onSubmit={onSubmitHandler} className="flex flex-col gap-4">
        <input
          name="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          placeholder="Username"
          className="border border-black w-full p-2"
        />
        <FieldError msg={errors.username} />
        <input
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="Email"
          className="border border-black w-full p-2"
        />
        <FieldError msg={errors.email} />
        <input
          name="displayName"
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="Display name"
          className="border border-black w-full p-2"
        />
        <FieldError msg={errors.displayName} />
        <input
          name="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="Password"
          className="border border-black w-full p-2"
        />
        <FieldError msg={errors.password} />

        <input
          name="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          placeholder="ConfirmPassword"
          className="border border-black w-full p-2"
        />
        <FieldError msg={errors.confirmPassword} />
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

export default RegisterPage;
