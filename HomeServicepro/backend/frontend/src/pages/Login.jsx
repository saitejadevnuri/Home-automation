import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import { toast } from "react-toastify";
import "./Login.css";

import { FaEnvelope, FaLock } from "react-icons/fa";
import houseImage from "../assets/home.png";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", formData);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("name", res.data.user.name);

      toast.success("Login successful!", { autoClose: 1200 });

      setTimeout(() => {
        if (res.data.role === "worker") navigate("/worker");
        else navigate("/dashboard");
      }, 1200);

    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-page">
      <img src={houseImage} className="bg-image" alt="background" />

      <div className="login-card">
        <h2 className="login-title">Welcome Back</h2>

        <form onSubmit={handleSubmit} className="form-wrapper">

          {/* Email */}
          <div className="input-box">
            <FaEnvelope className="input-icon" />
            <input
              className="input"
              name="email"
              placeholder="E-mail"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="input-box">
            <FaLock className="input-icon" />
            <input
              className="input"
              name="password"
              placeholder="Password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Forgot Password */}
          

          <button type="submit" className="login-btn">
            Login
          </button>

          <p className="bottom-text">
            Don't have an account?{" "}
            <span className="signup-link" onClick={() => navigate("/signup")}>
              Sign up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
