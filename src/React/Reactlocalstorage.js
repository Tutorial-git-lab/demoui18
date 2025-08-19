import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaCheckCircle, FaLink } from "react-icons/fa";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Reactlocalstorage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const sectionHeaderStyle = {
    borderBottom: "2px solid #007bff",
    paddingBottom: "5px",
    marginBottom: "15px",
    fontSize: "1.2rem",
    fontWeight: "bold",
    color: "#007bff",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  };

  const preStyle = {
    backgroundColor: "#f8f9fa",
    fontFamily: "monospace",
    fontSize: "0.95rem",
    border: "1px solid #dee2e6",
    padding: "15px",
    borderRadius: "5px",
    overflowX: "auto",
    whiteSpace: "pre",
  };

  // Step 1: Handle Login
  const handleLoginSubmit = async () => {
    try {
      const url = `${process.env.REACT_APP_BASE_URL}/Auth/login`;
      const response = await axios.post(url, { email, password });
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);
      localStorage.setItem("userName", response.data.userName);

      setEmail("");
      setPassword("");
      navigate("/dashboard");
    } catch (error) {
      alert("Login failed!");
    }
  };

  // Step 3: Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userName");
    navigate("/");
  };

  const userName = localStorage.getItem("userName");
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container bg-white p-5 shadow-sm rounded-4">
        <h1 className="text-center text-primary fw-bold mb-5">
          LocalStorage: Login & Logout
        </h1>

        {/* Step 1: Login Form */}
        <div className="card mb-4 shadow-sm rounded-3">
          <div style={sectionHeaderStyle}>
            <FaCheckCircle /> Step 1: Handle Login
          </div>
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                />
              </div>
              <div className="col-12 text-center mt-3">
                <button
                  className="btn btn-primary btn-lg px-5"
                  onClick={handleLoginSubmit}
                >
                  Login
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: Display Stored User Info */}
        <div className="card mb-4 shadow-sm rounded-3">
          <div style={sectionHeaderStyle}>
            <FaBook /> Step 2: Access Stored User Info
          </div>
          <div className="card-body">
            <p>
              <strong>User Name:</strong>{" "}
              <span className={`badge bg-success fs-6`}>
                {userName || "Not logged in"}
              </span>
            </p>
            <p>
              <strong>Role:</strong>{" "}
              <span className="badge bg-info fs-6">{role || "N/A"}</span>
            </p>
            <p>
              <strong>Token:</strong>{" "}
              <span className="badge bg-secondary fs-6">{token || "N/A"}</span>
            </p>
          </div>
        </div>

        {/* Step 3: Logout Button */}
        <div className="card mb-4 shadow-sm rounded-3">
          <div style={sectionHeaderStyle}>
            <FaLink /> Step 3: Handle Logout
          </div>
          <div className="card-body text-center">
            <button
              className="btn btn-danger btn-lg px-5"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>

        {/* Code Reference */}
        <div className="card shadow-sm rounded-3">
          <div style={sectionHeaderStyle}>
            <FaBook /> Code Reference
          </div>
          <div className="card-body">
            <pre style={preStyle}>{`// Accessing localStorage
const userName = localStorage.getItem("userName");
const role = localStorage.getItem("role");
const token = localStorage.getItem("token");`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reactlocalstorage;
