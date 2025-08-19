import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Netsearching() {
  return (
    <div className="container py-4">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-primary">Search Functionality in .NET Core API</h1>
        <p className="text-muted">
          Guide to implement search functionality for any entity like Student
          and Employee using a .NET Core API and React.
        </p>
      </div>

      <div className="accordion" id="searchAccordion">
        {/* Step 1: Backend */}
        <AccordionItem
          id="backend"
          title="Backend - API Controller"
          code={`[Route("api/[controller]")]
[ApiController]
public class StudentsController : ControllerBase
{
    private readonly AppDbContext _context;
    public StudentsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("search")]
    public IActionResult Search(string query)
    {
        if (string.IsNullOrEmpty(query))
            return Ok(_context.Students.ToList());

        return Ok(_context.Students.Where(s=>s.Name.Contains(query) || s.Email.Contains(query)).ToList());
    }
}`}
        />

        {/* Step 2: API Endpoint */}
        <AccordionItem
          id="endpoint"
          title="API Endpoint"
          content={
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <code>
                  GET https://localhost:7070/api/students/search?query=John
                </code>{" "}
                – Retrieves students matching the search query
              </li>
            </ul>
          }
        />

        {/* Step 3: Frontend */}
        <AccordionItem
          id="frontend"
          title="Frontend - React Component"
          code={`import React, { useState, useEffect } from "react";
import axios from "axios";

function StudentSearch() {
  const [query, setQuery] = useState("");
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const response = await axios.get("https://localhost:7070/api/students");
    setStudents(response.data);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    const response = await axios.get(\`https://localhost:7070/api/students/search?query=\${query}\`);
    setStudents(response.data);
  };

  return (
    <div>
      <form onSubmit={handleSearch} className="mb-3 d-flex gap-2">
        <input type="text" value={query} onChange={(e)=>setQuery(e.target.value)} className="form-control" placeholder="Search by name or email" />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      <div className="table-responsive">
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
      </div>
    </div>
  );
}

export default StudentSearch;`}
        />

        {/* Step 4: Summary */}
        <AccordionItem
          id="summary"
          title="Summary"
          content={
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                Backend uses a GET endpoint with a query string parameter to
                filter results.
              </li>
              <li className="list-group-item">
                Frontend React component makes an API call to fetch search
                results dynamically.
              </li>
              <li className="list-group-item">
                This approach works for any entity by adjusting the model and
                endpoint.
              </li>
            </ul>
          }
        />
      </div>
    </div>
  );
}

/* Reusable Accordion Item */
function AccordionItem({ id, title, code, content }) {
  return (
    <div className="accordion-item mb-2">
      <h2 className="accordion-header" id={`heading-${id}`}>
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse-${id}`}
          aria-expanded="false"
          aria-controls={`collapse-${id}`}
        >
          {title}
        </button>
      </h2>
      <div
        id={`collapse-${id}`}
        className="accordion-collapse collapse"
        aria-labelledby={`heading-${id}`}
        data-bs-parent="#searchAccordion"
      >
        <div className="accordion-body">
          {code ? (
            <pre className="bg-light p-3 rounded border overflow-auto">
              <code>{code}</code>
            </pre>
          ) : (
            content
          )}
        </div>
      </div>
    </div>
  );
}
