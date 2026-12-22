import { useState } from "react";
import PasswordInput from "../../components/PasswordInput";
import { Link, useNavigate } from "react-router-dom";

function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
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
    // The Blogify API has no sign-up: accounts are created by the admin
    setSuccess(true);
    setTimeout(() => navigate("/login"), 2500);
  };

  return (
    <form className="auth-card" onSubmit={handleSubmit}>
      <h1>Create Account</h1>
      <p className="auth-sub">Sign up to start sharing your stories</p>

      <label>
        Full name
        <input
          type="text"
          name="name"
          placeholder="John Doe"
          value={form.name}
          onChange={handleChange}
          required
        />
      </label>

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
      {success && <p className="form-success">Thanks! Accounts are created by the admin — log in with the account you were given.</p>}

      <button type="submit" className="btn btn-primary btn-block" disabled={success}>
        Sign up
      </button>

      <p className="auth-switch">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </form>
  );
}

export default SignUp;
