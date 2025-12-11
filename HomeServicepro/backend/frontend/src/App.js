import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components

import Sidebar from "./components/Sidebar";

// Pages
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import CustomerDashboard from "./pages/Dashboard";
import WorkerDashboard from "./pages/WorkerDashboard";
import CreateRequest from "./pages/CreateRequest";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {
  return (
    <Router>

      <ToastContainer position="top-center" theme="colored" />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Dashboard Routes (Wrapped with Sidebar) */}
        <Route
          path="/dashboard"
          element={
            <Sidebar>
              <CustomerDashboard />
            </Sidebar>
          }
        />

        <Route
          path="/worker"
          element={
            <Sidebar>
              <WorkerDashboard />
            </Sidebar>
          }
        />

        <Route
          path="/create-request"
          element={
            <Sidebar>
              <CreateRequest />
            </Sidebar>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
