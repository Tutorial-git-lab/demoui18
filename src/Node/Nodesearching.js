import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function Nodesearching() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="h4 text-primary fw-bold">
          Search Functionality in Node.js API (MongoDB)
        </h1>
        <p className="text-muted small">
          Step-by-step guide to implement search functionality for entities like{" "}
          <strong>Student</strong> or <strong>Employee</strong> using{" "}
          <strong>Node.js + Express + MongoDB</strong> backend and a React
          frontend.
        </p>
      </header>

      {/* Section: Backend */}
      <Section
        title="Backend - Express Route with MongoDB"
        color="text-primary"
      >
        <CodeBlock>
          {`// routes/studentRoutes.js
const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// Search endpoint
router.get("/search", async (req, res) => {
  try {
    const query = req.query.q || "";
    const students = await Student.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } }
      ]
    });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;`}
        </CodeBlock>
      </Section>

      {/* Section: Model */}
      <Section title="Mongoose Model" color="text-success">
        <CodeBlock>
          {`// models/Student.js
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  mobile: String
});

module.exports = mongoose.model("Student", studentSchema);`}
        </CodeBlock>
      </Section>

      {/* Section: API */}
      <Section title="API Endpoint Example" color="text-warning">
        <ul className="list-group mb-3">
          <li className="list-group-item">
            <code>GET http://localhost:5000/api/students/search?q=John</code> –
            Retrieves students matching <strong>John</strong> in name or email.
          </li>
        </ul>
      </Section>

      {/* Section: Frontend */}
      <Section title="Frontend - React Component" color="text-danger">
        <CodeBlock>
          {`import React, { useState } from "react";
import axios from "axios";

function StudentSearch() {
  const [query, setQuery] = useState("");
  const [students, setStudents] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    const response = await axios.get(\`http://localhost:5000/api/students/search?q=\${query}\`);
    setStudents(response.data);
  };

  return (
    <div className="card p-3">
      <form onSubmit={handleSearch} className="row g-2 mb-3">
        <div className="col-auto">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name or email"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="col-auto">
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </div>
      </form>

      <table className="table table-striped table-bordered">
        <thead className="table-light">
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student._id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentSearch;`}
        </CodeBlock>
      </Section>

      {/* Section: Summary */}
      <Section title="Summary" color="text-info">
        <ul className="list-group">
          <li className="list-group-item">
            Backend uses Express with MongoDB to filter results using{" "}
            <code>$regex</code>.
          </li>
          <li className="list-group-item">
            Frontend React component calls the API endpoint and displays results
            in a table.
          </li>
          <li className="list-group-item">
            Can be applied to any entity (Student, Employee, Customer, etc.).
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Section Component */
function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <h5 className={`fw-bold mb-2 ${color}`}>{title}</h5>
      <div>{children}</div>
    </section>
  );
}

/* CodeBlock Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light border rounded p-3 small text-dark overflow-auto">
      {children}
    </pre>
  );
}

export default Nodesearching;
