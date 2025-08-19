import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaGoogle, FaFacebookF } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Reactjwtauth() {
  const [showLogin, setShowLogin] = useState(false);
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
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);
      localStorage.setItem("userName", response.data.userName);

      setEmail("");
      setPassword("");
      setShowLogin(false);
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed!");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userName");
    navigate("/");
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="fw-bold text-primary">
            🔑 JWT Authentication - React
          </h1>
          <p className="text-muted">
            Login, Logout and Social login integration.
          </p>
        </div>

        {/* Auth Card */}
        <div className="card shadow-sm mb-4 rounded-3">
          <div className="card-header d-flex align-items-center gap-2 text-primary fw-bold">
            <FaBook /> Authentication State
          </div>
          <div className="card-body text-center">
            {localStorage.getItem("token") ? (
              <button className="btn btn-danger" onClick={handleLogout}>
                Logout
              </button>
            ) : (
              <button
                className="btn btn-primary"
                onClick={() => setShowLogin(true)}
              >
                Login
              </button>
            )}
          </div>
        </div>

        {/* Login Modal */}
        {showLogin && (
          <div
            className="modal d-block"
            tabIndex="-1"
            onClick={() => setShowLogin(false)}
          >
            <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
              <div className="modal-content shadow rounded-3">
                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title">Login</h5>
                  <button
                    className="btn-close btn-close-white"
                    onClick={() => setShowLogin(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <form onSubmit={handleLoginSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="Enter your email"
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="Enter your password"
                      />
                    </div>
                    <div className="d-flex justify-content-center gap-2 mb-3">
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                      >
                        <FaGoogle /> Google
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-primary btn-sm"
                      >
                        <FaFacebookF /> Facebook
                      </button>
                    </div>
                    <button type="submit" className="btn btn-primary w-100">
                      Login
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Summary Card */}
        <div className="card shadow-sm mt-4 rounded-3">
          <div className="card-header d-flex align-items-center gap-2 text-primary fw-bold">
            <FaBook /> Summary
          </div>
          <div className="card-body">
            <ul
              className="mb-0"
              style={{ fontSize: "1.1rem", lineHeight: "1.6" }}
            >
              <li>✅ JWT Authentication with Axios</li>
              <li>🔐 Login & Logout functionality</li>
              <li>🌐 Social Login buttons (Google, Facebook)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reactjwtauth;
