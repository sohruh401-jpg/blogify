import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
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
    setTimeout(() => navigate("/posts"), 1200);
  };

  return (
    <form className="auth-card" onSubmit={handleSubmit}>
      <h1>Welcome Back</h1>
      <p className="auth-sub">Enter your credentials to access your account</p>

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
        <input
          type="password"
          name="password"
          placeholder="••••••••"
          value={form.password}
          onChange={handleChange}
          required
        />
      </label>

      {error && <p className="form-error">{error}</p>}
      {success && <p className="form-success">Welcome back! Redirecting to posts…</p>}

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
