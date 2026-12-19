import { useState } from "react";
import PasswordInput from "../../components/PasswordInput";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useBlog } from "../../context/BlogContext";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useBlog();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setSuccess(true);
    login(form.email);
    setTimeout(() => navigate(location.state?.from || "/admin"), 900);
  };

  return (
    <form className="auth-card" onSubmit={handleSubmit}>
      <h1>Welcome Back</h1>
      <p className="auth-sub">Enter your credentials to access your account</p>
      <p className="auth-hint">Demo: enter any email and a password of 6+ characters.</p>

      <label>
        Email
        <input
          type="email"
          name="email"
          placeholder="name@example.com"
          value={form.email}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Password
        <PasswordInput
          name="password"
          placeholder="••••••••"
          value={form.password}
          onChange={handleChange}
          required
        />
      </label>

      {error && <p className="form-error">{error}</p>}
      {success && <p className="form-success">Welcome back! Opening your dashboard…</p>}

      <button type="submit" className="btn btn-primary btn-block" disabled={success}>
        Login
      </button>

      <p className="auth-switch">
        Don't have an account? <Link to="/signup">Sign up</Link>
      </p>
    </form>
  );
}

export default Login;
