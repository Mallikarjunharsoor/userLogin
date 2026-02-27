import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchDashboard } from "../services/authService";

const DashboardPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState(localStorage.getItem("username") || "User");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await fetchDashboard();
        setUsername(response.user.username);
        localStorage.setItem("username", response.user.username);
      } catch (_err) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        setError("Session expired. Please log in again.");
        setTimeout(() => navigate("/login", { replace: true }), 900);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [navigate]);

  const onLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login", { replace: true });
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="w-full max-w-xl rounded-3xl bg-card p-10 text-center shadow-soft">
        {loading ? (
          <p className="text-muted">Loading dashboard...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <>
            <p className="text-sm uppercase tracking-[0.22em] text-muted">Dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">
              Welcome, {username} <span aria-hidden="true">👋</span>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm text-muted">
              You are logged in with JWT auth and data from your protected API route.
            </p>
            <button
              className="mt-8 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-ink transition hover:border-accent hover:text-accent"
              onClick={onLogout}
              type="button"
            >
              Logout
            </button>
          </>
        )}
      </section>
    </main>
  );
};

export default DashboardPage;
