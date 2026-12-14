import { Link, Outlet } from "react-router-dom";
import Logo from "../components/Logo";
import { ArrowLeft } from "../components/Icons";
import loginIllustration from "../assets/images/login-illustration.webp";

function AuthLayout() {
  return (
    <div className="auth">
      <div className="auth-left">
        <div className="auth-box">
          <Logo />
          <Link to="/" className="back-link small">
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <Outlet />
        </div>
      </div>

      <div className="auth-right">
        <img src={loginIllustration} alt="Secure login" />
        <h2>Start Your Journey</h2>
        <p>Join thousands of creators sharing their stories on Blogify</p>
      </div>
    </div>
  );
}

export default AuthLayout;
