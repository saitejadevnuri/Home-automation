import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./CreateRequest.css"; 
import houseImage from "../assets/home.png";

const CreateRequest = () => {
  const [problem, setProblem] = useState("");
  const [category, setCategory] = useState("plumber");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "customer") {
      toast.error("You must be logged in as a customer!");
      navigate("/login");
      return;
    }

    try {
      await API.post(
        "/requests/create",
        { problem, category },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success("Request created successfully!", { autoClose: 1500 });

      setTimeout(() => navigate("/dashboard"), 1500);

    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create request");
    }
  };

  return (
    <div className="request-page">
      <img src={houseImage} className="request-bg" alt="bg" />

      <div className="request-card">
        <h2 className="request-title">Create Service Request 🛠️</h2>

        <form onSubmit={handleSubmit} className="request-form">

          <label className="req-label">Describe Your Problem</label>
          <textarea
            className="req-textarea"
            placeholder="           e.g., Water leak in bathroom sink"
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            required
          />

          <label className="req-label">Category</label>
          <select
            className="req-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="plumber">Plumber</option>
            <option value="electrician">Electrician</option>
            <option value="carpenter">Carpenter</option>
            <option value="painter">Painter</option>
            <option value="builder">Builder</option>
             <option value="cleaning">Cleaning Services</option>
              <option value="gardening">Gardening</option>
              <option value="security">Security</option>
          </select>

          <button type="submit" className="req-btn">
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateRequest;
