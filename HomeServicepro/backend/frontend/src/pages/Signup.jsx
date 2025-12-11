import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import "./Signup.css";
import { toast } from "react-toastify";

import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import houseImage from "../assets/home.png";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "customer",
    specialization: "",
    agree: false,
  });

  const [passwordStrength, setPasswordStrength] = useState("");
  const navigate = useNavigate();

  // Evaluate password strength
  const checkStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 1) return "Weak";
    if (strength === 2) return "Medium";
    return "Strong";
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "password") {
      setPasswordStrength(checkStrength(value));
    }

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.agree) {
      toast.error("You must agree to Terms & Conditions");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (passwordStrength === "Weak") {
      toast.error("Password is too weak!");
      return;
    }

    try {
      await API.post("/auth/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        specialization:
          formData.role === "worker" ? formData.specialization : "",
      });

      toast.success("Signup successful!", { autoClose: 1500 });
      setTimeout(() => navigate("/login"), 1500);

    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="signup-page">
      <img src={houseImage} className="bg-image" alt="house" />

      <div className="signup-card">
        <h2 className="create-title">Create Account</h2>

        {/* ⭐ Role Selection Toggle */}
        <div className="role-toggle">
          <button
            type="button"
            className={formData.role === "customer" ? "role-btn active" : "role-btn"}
            onClick={() => setFormData({ ...formData, role: "customer" })}
          >
            Customer
          </button>
          <button
            type="button"
            className={formData.role === "worker" ? "role-btn active" : "role-btn"}
            onClick={() => setFormData({ ...formData, role: "worker" })}
          >
            Worker
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form-wrapper">

          {/* Name */}
          <div className="input-box">
            <FaUser className="input-icon" />
            <input
              className="input"
              name="name"
              placeholder="Name"
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="input-box">
            <FaEnvelope className="input-icon" />
            <input
              className="input"
              name="email"
              placeholder="E-mail"
              type="email"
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
              onChange={handleChange}
              required
            />
          </div>

          {/* Password Strength Meter */}
          {formData.password && (
            <div className={`strength ${passwordStrength.toLowerCase()}`}>
              {passwordStrength} Password
            </div>
          )}

          {/* Confirm Password */}
          <div className="input-box">
            <FaLock className="input-icon" />
            <input
              className="input"
              name="confirmPassword"
              placeholder="Confirm password"
              type="password"
              onChange={handleChange}
              required
            />
          </div>

          {/* Specialization Dropdown (only for workers) */}
          <div className="input-box">
          {formData.role === "worker" && (
            <select
              className="dropdown" 
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              required
            >
              <option value="">Select Specialization</option>
              <option value="plumber">Plumber</option>
              <option value="electrician">Electrician</option>
              <option value="carpenter">Carpenter</option>
              <option value="painter">Painter</option>
              <option value="builder">Builder</option>
              <option value="ac-technician">AC Technician</option>
               <option value="cleaning">Cleaning Services</option>
              <option value="gardening">Gardening</option>
              <option value="security">Security</option>
            </select>
          )}
          </div>

          {/* Checkbox */}
          <div className="checkbox-row">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              className="checkbox"
            />
            <label>I agree to Terms and Conditions</label>
          </div>

          <button className="signup-btn" type="submit">
            Sign Up
          </button>

          <p className="bottom-text">
            Already have an account?{" "}
            <span className="login-link" onClick={() => navigate("/login")}>
              Login here
            </span>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Signup;
