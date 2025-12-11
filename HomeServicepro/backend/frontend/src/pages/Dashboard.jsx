import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";
import "./CustomerDashboard.css";
import houseImage from "../assets/home.png";
import { toast } from "react-toastify";

export default function CustomerDashboard() {
  const [requests, setRequests] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "customer") {
      toast.error("Access denied! Please login again.");
      nav("/login");
      return;
    }

    const fetchRequests = async () => {
      try {
        const res = await API.get("/customers/myrequests", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRequests(res.data);
      } catch (err) {
        toast.error("Session expired. Login again.");
        localStorage.clear();
        nav("/login");
      }
    };

    fetchRequests();
  }, [nav]);

  return (
    <div className="customer-page">
      <img className="customer-bg" src={houseImage} alt="bg" />

      <div className="customer-card">
        <h2 className="customer-title">My Service Requests</h2>

        <div className="customer-actions">
          <Link to="/create-request" className="req-btn-small">
            + Create Request
          </Link>
        </div>

        {requests.length === 0 ? (
          <p className="empty-info">No requests yet — create one now.</p>
        ) : (
          <div className="requests-container">
            {requests.map((r) => (
              <div className="request-box" key={r._id}>
                <div className="req-header">
                  <span className="req-category">{r.category}</span>
                  <span className={`req-status ${r.status}`}>{r.status}</span>
                </div>

                <div className="req-body">{r.problem}</div>

                <div className="req-footer">
                  <span className="req-date">
                    {new Date(r.createdAt).toLocaleString()}
                  </span>

                  <span className="req-worker">
                    {r.assignedWorkerId
                      ? `Worker: ${r.assignedWorkerId.name}`
                      : "Not assigned yet"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
