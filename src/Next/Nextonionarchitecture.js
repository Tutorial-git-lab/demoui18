import React from "react";
import { FaLayerGroup, FaCodeBranch, FaCheckCircle } from "react-icons/fa";

function Nextonionarchitecture() {
  return (
    <div
      style={{
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <div className="container bg-white p-5 shadow rounded">
        <h1 className="text-center text-primary fw-bold mb-4">
          <FaLayerGroup className="me-2" />
          Next.js Onion Architecture
        </h1>

        <p className="lead text-secondary text-center mb-5">
          Learn how to structure your Next.js application using the Onion
          Architecture for better maintainability, separation of concerns, and
          scalability.
        </p>

        <div className="row g-4">
          {/* Core Layer */}
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body text-center">
                <FaCodeBranch size={40} className="text-primary mb-3" />
                <h5 className="card-title fw-bold">Core Layer</h5>
                <p className="card-text text-muted">
                  Contains business logic, entities, and interfaces. This layer
                  is independent of frameworks and databases.
                </p>
              </div>
            </div>
          </div>

          {/* Application Layer */}
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body text-center">
                <FaCheckCircle size={40} className="text-success mb-3" />
                <h5 className="card-title fw-bold">Application Layer</h5>
                <p className="card-text text-muted">
                  Implements business use cases and orchestrates logic from core
                  to infrastructure.
                </p>
              </div>
            </div>
          </div>

          {/* Infrastructure Layer */}
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body text-center">
                <FaLayerGroup size={40} className="text-warning mb-3" />
                <h5 className="card-title fw-bold">Infrastructure Layer</h5>
                <p className="card-text text-muted">
                  Handles external concerns like databases, APIs, logging, and
                  file storage while implementing core interfaces.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="alert alert-info text-center mt-5">
          <strong>Tip:</strong> Keep your dependencies pointing inward. Outer
          layers depend on inner layers, never the other way around.
        </div>
      </div>
    </div>
  );
}

export default Nextonionarchitecture;
