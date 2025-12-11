import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState(localStorage.getItem("role"));
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // 🔄 Listen for localStorage changes (login/logout)
  useEffect(() => {
    const handleStorageChange = () => {
      setRole(localStorage.getItem("role"));
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // ✅ Also check role on component load and re-render
  useEffect(() => {
    setRole(localStorage.getItem("role"));
  }, []);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    alert("Logged out successfully!");
    setRole(null);
    navigate("/login");
  };

  return (
    <nav
      style={{
        background: "#222",
        color: "white",
        padding: "12px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ margin: 0, color: "#00bcd4", textAlign:"center"}}>🏠 HomeServicePro</h2>

      <div style={{ display: "flex", alignItems: "center" }}>
        {!role && (
          <>
           
          </>
        )}

        {role === "customer" && (
          <>
            <Link to="/dashboard" style={linkStyle}>
              Dashboard
            </Link>
            <Link to="/create-request" style={linkStyle}>
              Create Request
            </Link>
          </>
        )}

        {role === "worker" && (
          <>
            <Link to="/worker" style={linkStyle}>
              My Jobs
            </Link>
          </>
        )}

        {role && (
          <div style={{ position: "relative" }} ref={dropdownRef}>
            <FaUserCircle
              size={28}
              style={{ cursor: "pointer", color: "#00bcd4", marginLeft: "15px" }}
              onClick={() => setShowDropdown((prev) => !prev)}
            />
            {showDropdown && (
              <div
                style={{
                  position: "absolute",
                  top: "40px",
                  right: 0,
                  background: "#333",
                  borderRadius: "8px",
                  minWidth: "160px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                  zIndex: 10,
                }}
              >
                <p
                  style={{
                    margin: 0,
                    padding: "10px 15px",
                    cursor: "pointer",
                    color: "#fff",
                  }}
                  onClick={() => navigate(role === "worker" ? "/worker" : "/dashboard")}
                >
                  View Profile
                </p>
                <hr style={{ border: "0.5px solid #444", margin: 0 }} />
                <p
                  style={{
                    margin: 0,
                    padding: "10px 15px",
                    cursor: "pointer",
                    color: "#f44336",
                  }}
                  onClick={handleLogout}
                >
                  Logout
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

const linkStyle = {
  color: "white",
  marginRight: "15px",
  textDecoration: "none",
  fontWeight: "500",
};

export default Navbar;
