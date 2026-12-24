import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useBlog } from "../context/BlogContext";
import {
  PenIcon,
  DashboardIcon,
  FileTextIcon,
  PlusIcon,
  LogoutIcon,
  MenuIcon,
  CloseIcon,
} from "../components/Icons";
import "../admin.css";

function AdminLayout() {
  const { user, logout, checkSession } = useBlog();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  // Make sure the saved token is still accepted by the server
  useEffect(() => {
    if (user) checkSession().catch(() => {});
  }, [user, checkSession]);

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;

  const close = () => setOpen(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="admin">
      <aside className={open ? "sidebar open" : "sidebar"}>
        <div className="sidebar-head">
          <Link to="/" className="sidebar-logo" onClick={close}>
            <PenIcon size={18} />
            <span>Blogify</span>
          </Link>
          <p>Admin Panel</p>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/admin" end onClick={close}>
            <DashboardIcon size={16} /> Dashboard
          </NavLink>
          <NavLink to="/admin/posts" onClick={close}>
            <FileTextIcon size={16} /> Posts
          </NavLink>
          <NavLink to="/admin/create" onClick={close}>
            <PlusIcon size={16} /> Create Post
          </NavLink>
        </nav>

        <button className="sidebar-logout" onClick={handleLogout}>
          <LogoutIcon size={16} /> Logout
        </button>
      </aside>

      {open && <div className="sidebar-backdrop" onClick={close} />}

      <div className="admin-main">
        <header className="admin-topbar">
          <button className="admin-menu" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
          <span className="sidebar-logo">
            <PenIcon size={18} />
            <span>Blogify</span>
          </span>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
