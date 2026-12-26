import { Link } from "react-router-dom";
import { LockIcon } from "../../components/Icons";

// The Blogify API has no sign-up endpoint: admin accounts are given by the API owner.
// So this page explains how to get access instead of pretending to create an account.
function SignUp() {
  return (
    <div className="auth-card">
      <span className="auth-icon">
        <LockIcon size={22} />
      </span>
      <h1>Create Account</h1>
      <p className="auth-sub">
        New accounts are created by the Blogify administrator. Ask the admin for your login and password, then sign in.
      </p>

      <Link to="/login" className="btn btn-primary btn-block">
        Go to Login
      </Link>

      <p className="auth-switch">
        Just want to read? <Link to="/posts">Browse posts</Link>
      </p>
    </div>
  );
}

export default SignUp;
