import axios from "axios";
import { useEffect, useState } from "react";
import {
  FaUser,
  FaSignInAlt,
  FaGoogle,
  FaFacebookF,
  FaTwitter,
  FaSearch,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

function SuperHeader() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("token"));
  }, []);

  // Login submit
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

        setShowLogin(false);
        setEmail("");
        setPassword("");
        setIsLoggedIn(true);
        navigate("/dashboard");
      } else {
        alert("Login failed. Please check your credentials.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <>
      {/* HEADER NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary bg-gradient shadow-sm sticky-top">
        <div className="container-fluid">
          {/* Brand */}
          <Link to="/" className="navbar-brand fw-bold">
            🌐 Dhakad Infotech
          </Link>

          {/* Toggle for Mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-between"
            id="navbarContent"
          >
            {/* Search */}
            <form
              className="d-flex mx-auto my-2 my-lg-0"
              style={{ maxWidth: "400px" }}
            >
              <div className="input-group shadow-sm rounded-pill">
                <span className="input-group-text bg-white border-0">
                  <FaSearch className="text-muted" />
                </span>
                <input
                  className="form-control border-0 rounded-end-pill"
                  type="search"
                  placeholder="Search projects..."
                />
              </div>
            </form>

            {/* Right Side */}
            <div className="d-flex align-items-center gap-3 flex-wrap">
              <span className="badge bg-light text-dark px-3 py-2 shadow-sm">
                📞{" "}
                <a
                  href="tel:+919990364345"
                  className="text-dark text-decoration-none"
                >
                  +91 99903 64345
                </a>
              </span>

              {!isLoggedIn ? (
                <>
                  <button
                    className="btn btn-outline-light btn-sm shadow-sm"
                    onClick={() => setShowSignup(true)}
                  >
                    <FaUser className="me-1" /> Sign Up
                  </button>
                  <button
                    className="btn btn-warning btn-sm shadow-sm"
                    onClick={() => setShowLogin(true)}
                  >
                    <FaSignInAlt className="me-1" /> Login
                  </button>
                </>
              ) : (
                <div className="dropdown">
                  <img
                    src={
                      localStorage.getItem("userImageUrl") ||
                      "https://i.pravatar.cc/40"
                    }
                    alt="Profile"
                    className="rounded-circle dropdown-toggle border border-light"
                    data-bs-toggle="dropdown"
                    style={{
                      width: "45px",
                      height: "45px",
                      cursor: "pointer",
                      boxShadow: "0 0 6px rgba(0,0,0,0.3)",
                    }}
                  />
                  <ul className="dropdown-menu dropdown-menu-end shadow-lg rounded-3">
                    <li className="px-3 py-2 border-bottom text-center">
                      <small className="text-muted">Logged in as</small>
                      <div className="fw-bold">
                        {localStorage.getItem("userName")}
                      </div>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/profile">
                        <FaUser className="text-primary me-2" />
                        Edit Profile
                      </Link>
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-danger"
                        onClick={handleLogout}
                      >
                        <FaSignInAlt className="me-2" /> Logout
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* LOGIN MODAL */}
      {showLogin && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content shadow-lg border-0 rounded-4">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">Welcome Back 👋</h5>
                <button
                  className="btn-close btn-close-white"
                  onClick={() => setShowLogin(false)}
                ></button>
              </div>
              <div className="modal-body p-4">
                <form onSubmit={handleLoginSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control rounded-pill shadow-sm"
                      placeholder="Enter email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control rounded-pill shadow-sm"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary w-100 rounded-pill"
                  >
                    <FaSignInAlt className="me-1" /> Login
                  </button>
                </form>

                <div className="text-center mt-3">
                  <small className="text-muted">Or continue with</small>
                  <div className="d-flex justify-content-center gap-2 mt-2">
                    <button
                      className="btn btn-outline-danger btn-sm rounded-circle"
                      title="Login with Google"
                    >
                      <FaGoogle />
                    </button>
                    <button
                      className="btn btn-outline-primary btn-sm rounded-circle"
                      title="Login with Facebook"
                    >
                      <FaFacebookF />
                    </button>
                    <button
                      className="btn btn-outline-info btn-sm rounded-circle"
                      title="Login with Twitter"
                    >
                      <FaTwitter />
                    </button>
                  </div>
                </div>

                <p className="text-center mt-3">
                  No account?{" "}
                  <button
                    type="button"
                    className="btn btn-link p-0"
                    onClick={() => {
                      setShowLogin(false);
                      setShowSignup(true);
                    }}
                  >
                    Sign Up
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SIGNUP MODAL */}
      {showSignup && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content shadow-lg border-0 rounded-4">
              <div className="modal-header bg-success text-white">
                <h5 className="modal-title">Create Account ✨</h5>
                <button
                  className="btn-close btn-close-white"
                  onClick={() => setShowSignup(false)}
                ></button>
              </div>
              <div className="modal-body p-4">
                <form>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control rounded-pill shadow-sm"
                      placeholder="Your Name"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control rounded-pill shadow-sm"
                      placeholder="name@example.com"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control rounded-pill shadow-sm"
                      placeholder="Choose a password"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-success w-100 rounded-pill"
                  >
                    Create Account
                  </button>
                </form>

                <div className="text-center mt-3">
                  <small className="text-muted">Or sign up with</small>
                  <div className="d-flex justify-content-center gap-2 mt-2">
                    <button
                      className="btn btn-outline-danger btn-sm rounded-circle"
                      title="Google"
                    >
                      <FaGoogle />
                    </button>
                    <button
                      className="btn btn-outline-primary btn-sm rounded-circle"
                      title="Facebook"
                    >
                      <FaFacebookF />
                    </button>
                    <button
                      className="btn btn-outline-info btn-sm rounded-circle"
                      title="Twitter"
                    >
                      <FaTwitter />
                    </button>
                  </div>
                </div>

                <p className="text-center mt-3">
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="btn btn-link p-0"
                    onClick={() => {
                      setShowSignup(false);
                      setShowLogin(true);
                    }}
                  >
                    Sign in
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default SuperHeader;
