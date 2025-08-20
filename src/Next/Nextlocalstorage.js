import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaBook, FaCheckCircle, FaLink } from "react-icons/fa";

function Nextlocalstorage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/Auth/login`,
        { email, password }
      );

      if (response.data.statusCode === "200") {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.role);
        localStorage.setItem("userName", response.data.userName);
        localStorage.setItem(
          "userImageUrl",
          response.data.userImageUrl || "https://i.pravatar.cc/40"
        );

        setEmail("");
        setPassword("");
        navigate("/dashboard");
      } else {
        alert("Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="bg-light min-vh-100 d-flex justify-content-center align-items-start p-4">
      <div className="container bg-white shadow rounded p-4">
        <h1 className="fw-bold text-center text-primary mb-4">
          LocalStorage: Login & Logout Guide
        </h1>

        {/* Login Form */}
        <div className="card shadow-sm mb-5">
          <div className="card-header bg-primary text-white fw-bold">
            🔐 Demo Login Form
          </div>
          <div className="card-body">
            <form onSubmit={handleLoginSubmit}>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="d-flex justify-content-between">
                <button type="submit" className="btn btn-success">
                  Login
                </button>
                <button
                  type="button"
                  className="btn btn-outline-danger"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Step 1 */}
        <div className="card mb-4">
          <div className="card-header bg-light fw-bold text-primary">
            <FaCheckCircle className="me-2" /> Step 1: Handle Login
          </div>
          <div className="card-body">
            <pre className="bg-light p-3 rounded border">
              {`const handleLoginSubmit = async (email, password) => {
  try {
    const response = await axios.post(\`\${process.env.REACT_APP_BASE_URL}/Auth/login\`, { email, password });
    if(response.data.statusCode === "200") {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);
      localStorage.setItem("userName", response.data.userName);
      localStorage.setItem("userImageUrl", response.data.userImageUrl || "https://i.pravatar.cc/40");
      navigate("/dashboard");
    }
  } catch (error) {
    console.error("Login error:", error);
  }
};`}
            </pre>
          </div>
        </div>

        {/* Step 2 */}
        <div className="card mb-4">
          <div className="card-header bg-light fw-bold text-primary">
            <FaBook className="me-2" /> Step 2: Check Login Status
          </div>
          <div className="card-body">
            <pre className="bg-light p-3 rounded border">
              {`const isLoggedIn = !!localStorage.getItem("token");`}
            </pre>
          </div>
        </div>

        {/* Step 3 */}
        <div className="card mb-4">
          <div className="card-header bg-light fw-bold text-primary">
            <FaBook className="me-2" /> Step 3: Access Stored User Info
          </div>
          <div className="card-body">
            <pre className="bg-light p-3 rounded border">
              {`const userName = localStorage.getItem("userName");
const role = localStorage.getItem("role");
const token = localStorage.getItem("token");
const userImageUrl = localStorage.getItem("userImageUrl");`}
            </pre>
          </div>
        </div>

        {/* Step 4 */}
        <div className="card mb-4">
          <div className="card-header bg-light fw-bold text-primary">
            <FaLink className="me-2" /> Step 4: Handle Logout
          </div>
          <div className="card-body">
            <pre className="bg-light p-3 rounded border">
              {`const handleLogout = () => {
  localStorage.clear();
  navigate("/");
};`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Nextlocalstorage;
