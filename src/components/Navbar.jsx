import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo";
import { MenuIcon, CloseIcon } from "./Icons";
import { useBlog } from "../context/BlogContext";

function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { user } = useBlog();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Logo onClick={close} />

        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>

        <nav className={open ? "nav-links open" : "nav-links"}>
          <NavLink to="/" end onClick={close}>
            Home
          </NavLink>
          <NavLink to="/posts" onClick={close}>
            Posts
          </NavLink>
          {user ? (
            <Link to="/admin" className="btn btn-primary btn-sm" onClick={close}>
              Dashboard
            </Link>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm" onClick={close}>
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
