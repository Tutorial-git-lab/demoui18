import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Nextfacebookauth() {
  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div
        className="card shadow-lg border-0 rounded-4"
        style={{ width: "28rem" }}
      >
        <div className="card-header text-center bg-primary text-white rounded-top-4">
          <h3 className="mb-0 fw-bold">Next.js Facebook Auth</h3>
        </div>
        <div className="card-body text-center p-4">
          <h5 className="card-title mb-3 text-dark">
            Sign in with your Facebook account
          </h5>
          <p className="text-muted small mb-4">
            Securely authenticate with Facebook to access your profile.
          </p>
          <button className="btn btn-primary btn-lg w-100 d-flex align-items-center justify-content-center gap-2">
            <i className="bi bi-facebook fs-5"></i> Continue with Facebook
          </button>
        </div>
        <div className="card-footer text-center text-muted small bg-light">
          <p className="mb-0">
            Don’t have an account? <a href="#">Sign up</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Nextfacebookauth;
