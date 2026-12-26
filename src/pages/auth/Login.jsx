import { useState } from "react";
import PasswordInput from "../../components/PasswordInput";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useBlog } from "../../context/BlogContext";
import { errorMessage } from "../../api/blogApi";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, sessionExpired, user } = useBlog();
  const [form, setForm] = useState({ login: "", password: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    try {
      await login(form.login.trim(), form.password);
      navigate(location.state?.from || "/admin");
    } catch (err) {
      setError(
        err.status === 401 || err.status === 400
          ? "Login or password is incorrect."
          : errorMessage(err, "Could not log in. Please try again."),
      );
      setSending(false);
    }
  }

  // An admin who is already logged in goes straight to the dashboard
  if (user && !sending) return <Navigate to="/admin" replace />;

  return (
    <form className="auth-card" onSubmit={handleSubmit}>
      <h1>Welcome Back</h1>
      <p className="auth-sub">Enter your credentials to access your account</p>

      {sessionExpired && !error && <p className="form-notice">Your session has expired. Please log in again.</p>}

      <label>
        Login
        <input
          type="text"
          name="login"
          placeholder="admin"
          autoComplete="username"
          value={form.login}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Password
        <PasswordInput
          name="password"
          placeholder="••••••••"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          required
        />
      </label>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
        {sending ? "Logging in…" : "Login"}
      </button>

      <p className="auth-switch">
        Don't have an account? <Link to="/signup">Sign up</Link>
      </p>
    </form>
  );
}

export default Login;
