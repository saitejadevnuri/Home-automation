import { useState, useEffect } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./WorkerDashboard.css";
import houseImage from "../assets/home.png";

export default function WorkerDashboard() {
  const [jobs, setJobs] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // Access Control
    if (!token || role !== "worker") {
      toast.error("Worker access only!");
      nav("/login");
      return;
    }

    // Fetch jobs inside useEffect to avoid dependency warnings
    const loadJobs = async () => {
      try {
        const res = await API.get("/requests/myjobs", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setJobs(res.data);
      } catch {
        toast.error("Session expired");
        localStorage.clear();
        nav("/login");
      }
    };

    loadJobs();
  }, [nav]);

  const markComplete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.put(
        "/requests/update-status",
        { requestId: id, status: "completed" },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Job marked complete!");

      // Reload updated jobs list
      const res = await API.get("/requests/myjobs", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setJobs(res.data);

    } catch {
      toast.error("Error completing job.");
    }
  };

  return (
    <div className="worker-page">
      <img className="worker-bg" src={houseImage} alt="bg" />

      <div className="worker-card">
        <h2 className="worker-title">Assigned Jobs</h2>

        {jobs.length === 0 ? (
          <p className="empty-job">No jobs assigned yet.</p>
        ) : (
          <div className="jobs-container">
            {jobs.map((j) => (
              <div className="job-box" key={j._id}>
                <div className="job-top">
                  <span className="job-category">{j.category}</span>
                  <span className={`job-status ${j.status}`}>{j.status}</span>
                </div>

                <div className="job-body">{j.problem}</div>

                <div className="job-bottom">
                  <span className="job-date">
                    {new Date(j.createdAt).toLocaleString()}
                  </span>

                  {j.status !== "completed" && (
                    <button
                      className="job-complete-btn"
                      onClick={() => markComplete(j._id)}
                    >
                      Mark Completed
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
