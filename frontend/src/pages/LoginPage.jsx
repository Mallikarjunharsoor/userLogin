import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import AuthCard from "../components/AuthCard";
import { loginUser } from "../services/authService";

const LoginPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await loginUser(form);
      localStorage.setItem("token", response.token);
      localStorage.setItem("username", response.user.username);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <AuthCard title="Welcome back" subtitle="Log in to continue">
        <form className="space-y-4" onSubmit={onSubmit}>
          <input
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none ring-accent transition focus:ring-2"
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={onChange}
            required
          />
          <input
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none ring-accent transition focus:ring-2"
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={onChange}
            required
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            className="w-full rounded-xl bg-ink px-4 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-70"
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Log in"}
          </button>
        </form>
        <p className="mt-5 text-sm text-muted">
          New here?{" "}
          <Link className="font-medium text-accent" to="/signup">
            Create account
          </Link>
        </p>
      </AuthCard>
    </main>
  );
};

export default LoginPage;
