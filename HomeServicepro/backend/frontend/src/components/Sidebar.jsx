import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaHome, FaClipboardList, FaTools, FaBars, FaSignOutAlt } from "react-icons/fa";
import "./Sidebar.css";
import { toast } from "react-toastify";


export default function Sidebar({ children }) {
  const nav = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [role, setRole] = useState(null);
  const [name, setName] = useState("");

  useEffect(() => {
    const r = localStorage.getItem("role");
    const n = localStorage.getItem("name"); // optional if you saved it
    setRole(r);
    setName(n || "User");
  }, []);

  const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("name");

  window.dispatchEvent(new Event("storage"));

  toast.success("Logged out successfully!", { autoClose: 1500 });

  // Delay redirect slightly so toast is visible
  setTimeout(() => {
    nav("/");
  }, 1200);
};


  return (
    <div className={`layout ${collapsed ? "collapsed" : ""}`}>
      <aside className="sidebar">

        {/* PROFILE SECTION */}
        <div className="profile-section">
          <div className="avatar">{name.charAt(0).toUpperCase()}</div>
          {!collapsed && (
            <div className="profile-info">
              <div className="profile-name">{name}</div>
              <div className="role-badge">{role}</div>
            </div>
          )}
        </div>

        <nav className="menu">

          {/* Customer Menu */}
          {role === "customer" && (
            <>
              <NavLink to="/dashboard" className="menu-item">
                <FaHome className="icon" /> {!collapsed && "Dashboard"}
              </NavLink>

              <NavLink to="/create-request" className="menu-item">
                <FaTools className="icon" /> {!collapsed && "Create Request"}
              </NavLink>
            </>
          )}

          {/* Worker Menu */}
          {role === "worker" && (
            <NavLink to="/worker" className="menu-item">
              <FaClipboardList className="icon" /> {!collapsed && "My Jobs"}
            </NavLink>
          )}

        </nav>

        {/* Bottom options */}
        <div className="sidebar-bottom">
          <button className="toggle" onClick={() => setCollapsed(!collapsed)}>
            <FaBars />
          </button>

          <button className="logout" onClick={logout}>
            <FaSignOutAlt /> {!collapsed && "Logout"}
          </button>
        </div>

      </aside>

      <main className="main">{children}</main>
    </div>
  );
}
