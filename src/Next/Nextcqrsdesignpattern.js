import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaProjectDiagram } from "react-icons/fa";

function Nextcqrsdesignpattern() {
  return (
    <div className="container py-5">
      {/* Page Header */}
      <div className="text-center mb-4">
        <h1 className="fw-bold text-primary">
          <FaProjectDiagram className="me-2" />
          Next.js CQRS Design Pattern
        </h1>
        <p className="text-muted">
          Clean architecture approach for separating **Command** and **Query**
          responsibilities.
        </p>
      </div>

      {/* Bootstrap Card */}
      <div className="card shadow-lg border-0 rounded-3">
        <div className="card-header bg-primary text-white fw-bold">
          What is CQRS?
        </div>
        <div className="card-body">
          <p className="card-text">
            <strong>CQRS (Command Query Responsibility Segregation)</strong> is
            a design pattern that separates the read and write operations of a
            system.
          </p>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              📝 <strong>Command:</strong> Handles operations that modify data
              (Create, Update, Delete).
            </li>
            <li className="list-group-item">
              🔍 <strong>Query:</strong> Handles operations that only read or
              fetch data.
            </li>
            <li className="list-group-item">
              🚀 Improves scalability, performance, and maintainability of
              complex apps.
            </li>
          </ul>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-5">
        <button className="btn btn-outline-primary px-4 rounded-pill shadow-sm">
          Learn More
        </button>
      </div>
    </div>
  );
}

export default Nextcqrsdesignpattern;
