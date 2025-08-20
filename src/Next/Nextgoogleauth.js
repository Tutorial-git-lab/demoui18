import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Nextgoogleauth() {
  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div
        className="card shadow-lg border-0 rounded-4"
        style={{ width: "28rem" }}
      >
        {/* Header */}
        <div className="card-header text-center bg-danger text-white rounded-top-4">
          <h3 className="mb-0 fw-bold">Next.js Google Auth</h3>
        </div>

        {/* Body */}
        <div className="card-body text-center p-4">
          <h5 className="card-title mb-3 text-dark">
            Sign in with your Google account
          </h5>
          <p className="text-muted small mb-4">
            Authenticate securely using your Google profile to access the app.
          </p>

          {/* Google Login Button */}
          <button className="btn btn-danger btn-lg w-100 d-flex align-items-center justify-content-center gap-2">
            <i className="bi bi-google fs-5"></i> Continue with Google
          </button>
        </div>

        {/* Footer */}
        <div className="card-footer text-center text-muted small bg-light">
          <p className="mb-0">
            Don’t have an account? <a href="#">Sign up</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Nextgoogleauth;
