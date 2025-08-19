import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netpagination() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="h4 fw-bold text-primary">Pagination in .NET Core API</h1>
        <p className="text-muted small">
          Guide to implement pagination for any entity like{" "}
          <strong>Student</strong> and <strong>Employee</strong> using a .NET
          Core API and React.
        </p>
      </header>

      {/* Step 1: Backend */}
      <Section title="Backend - API Controller" color="info">
        <CodeBlock>{`[Route("api/[controller]")]
[ApiController]
public class StudentsController : ControllerBase
{
    private readonly AppDbContext _context;
    public StudentsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("paginated")]
    public IActionResult GetPaginated(int pageNumber = 1, int pageSize = 10)
    {
        var totalRecords = _context.Students.Count();
        var students =  _context.Students
                                .Skip((pageNumber - 1) * pageSize)
                                .Take(pageSize)
                                .ToList();

        var response = new
        {
            TotalRecords = totalRecords,
            PageNumber = pageNumber,
            PageSize = pageSize,
            Data = students
        };

        return Ok(response);
    }
}`}</CodeBlock>
      </Section>

      {/* Step 2: API Endpoint */}
      <Section title="API Endpoint" color="success">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <code>
              GET
              https://localhost:7070/api/students/paginated?pageNumber=1&pageSize=10
            </code>{" "}
            – Retrieves students for page 1 with 10 records per page
          </li>
        </ul>
      </Section>

      {/* Step 3: Frontend */}
      <Section title="Frontend - React Component" color="warning">
        <CodeBlock>{`import React, { useState, useEffect } from "react";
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
    const response = await axios.get(\`/api/students/paginated?pageNumber=\${pageNumber}&pageSize=\${pageSize}\`);
    setStudents(response.data.data);
    setTotalRecords(response.data.totalRecords);
  };

  const totalPages = Math.ceil(totalRecords / pageSize);

  return (
    <div>
      <div className="mb-3 d-flex align-items-center">
        <label className="me-2">Page Size:</label>
        <select
          value={pageSize}
          onChange={(e) => setPageSize(Number(e.target.value))}
          className="form-select w-auto"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
      </div>

      <table className="table table-bordered table-striped">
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
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="d-flex justify-content-between align-items-center mt-3">
        <button
          onClick={() => setPageNumber(Math.max(pageNumber - 1, 1))}
          className="btn btn-outline-primary"
          disabled={pageNumber === 1}
        >
          Prev
        </button>
        <span>Page {pageNumber} of {totalPages}</span>
        <button
          onClick={() => setPageNumber(Math.min(pageNumber + 1, totalPages))}
          className="btn btn-outline-primary"
          disabled={pageNumber === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default StudentPagination;`}</CodeBlock>
      </Section>

      {/* Step 4: Summary */}
      <Section title="Summary" color="purple">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Backend uses <code>Skip</code> and <code>Take</code> to implement
            pagination.
          </li>
          <li className="list-group-item">
            Frontend allows selecting page size and navigating pages
            dynamically.
          </li>
          <li className="list-group-item">
            This approach can be reused for any entity by updating the model and
            API endpoint.
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, color, children }) {
  return (
    <div className="card mb-4 shadow-sm">
      <div className={`card-header text-white bg-${color}`}>{title}</div>
      <div className="card-body">{children}</div>
    </div>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Netpagination;
