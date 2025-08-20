import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function Nodepagination() {
  return (
    <div className="container py-4">
      {/* Header */}
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">
          Pagination in Node.js + MongoDB
        </h2>
        <p className="text-muted small">
          Implement pagination for entities like <strong>Student</strong> using{" "}
          <strong>Express.js</strong> and <strong>MongoDB (Mongoose)</strong>.
        </p>
      </div>

      {/* Backend Section */}
      <Section title="Backend - Express API (students.js)" color="text-primary">
        <CodeBlock>
          {`const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// GET paginated students
router.get("/paginated", async (req, res) => {
  try {
    const pageNumber = parseInt(req.query.pageNumber) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;

    const totalRecords = await Student.countDocuments();
    const students = await Student.find()
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize);

    res.json({
      totalRecords,
      pageNumber,
      pageSize,
      data: students,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;`}
        </CodeBlock>
      </Section>

      {/* Mongoose Section */}
      <Section title="Mongoose Model (Student.js)" color="text-success">
        <CodeBlock>
          {`const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  mobile: String
});

module.exports = mongoose.model("Student", studentSchema);`}
        </CodeBlock>
      </Section>

      {/* Frontend Section */}
      <Section
        title="Frontend - React Pagination Component"
        color="text-warning"
      >
        <CodeBlock>
          {`import React, { useState, useEffect } from "react";
import axios from "axios";

function StudentPagination() {
  const [students, setStudents] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalRecords, setTotalRecords] = useState(0);

  useEffect(() => {
    fetchStudents();
  }, [pageNumber, pageSize]);

  const fetchStudents = async () => {
    const response = await axios.get(\`http://localhost:5000/api/students/paginated?pageNumber=\${pageNumber}&pageSize=\${pageSize}\`);
    setStudents(response.data.data);
    setTotalRecords(response.data.totalRecords);
  };

  const totalPages = Math.ceil(totalRecords / pageSize);

  return (
    <div className="card shadow p-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <label className="fw-bold">
          Page Size:
          <select className="form-select form-select-sm ms-2 d-inline-block w-auto"
            value={pageSize} onChange={(e)=>setPageSize(Number(e.target.value))}>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </label>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>Name</th><th>Email</th><th>Mobile</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="d-flex justify-content-between align-items-center">
        <button
          className="btn btn-sm btn-outline-primary"
          disabled={pageNumber===1}
          onClick={()=>setPageNumber(pageNumber-1)}>
          ◀ Prev
        </button>
        <span className="fw-bold">
          Page {pageNumber} of {totalPages}
        </span>
        <button
          className="btn btn-sm btn-outline-primary"
          disabled={pageNumber===totalPages}
          onClick={()=>setPageNumber(pageNumber+1)}>
          Next ▶
        </button>
      </div>
    </div>
  );
}

export default StudentPagination;`}
        </CodeBlock>
      </Section>

      {/* Summary */}
      <Section title="Summary" color="text-info">
        <ul className="list-group small">
          <li className="list-group-item">
            <strong>Backend:</strong> Uses <code>skip()</code> and{" "}
            <code>limit()</code> in MongoDB.
          </li>
          <li className="list-group-item">
            <strong>Frontend:</strong> React fetches students dynamically with
            page number and size.
          </li>
          <li className="list-group-item">
            <strong>Reusable:</strong> Can be applied to any entity (Employee,
            Product, etc.).
          </li>
        </ul>
      </Section>
    </div>
  );
}

// Reusable Components
function Section({ title, color, children }) {
  return (
    <div className="mb-4">
      <h5 className={`${color} fw-bold mb-2`}>{title}</h5>
      {children}
    </div>
  );
}

function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border overflow-auto small">
      <code>{children}</code>
    </pre>
  );
}

export default Nodepagination;
