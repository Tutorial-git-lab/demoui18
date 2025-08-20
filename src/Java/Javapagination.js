import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Javapagination() {
  return (
    <div className="container py-5">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="h4 text-primary fw-bold">
          Pagination in Spring Boot API
        </h1>
        <p className="text-muted small">
          Implement pagination for any entity like <strong>Student</strong> and
          <strong> Employee</strong> using a Spring Boot API and React.
        </p>
      </header>

      {/* Backend - Spring Boot Controller */}
      <Section title="Backend - API Controller" color="text-primary">
        <CodeBlock>
          {`@RestController
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private StudentRepository studentRepository;

    @GetMapping("/paginated")
    public ResponseEntity<Map<String, Object>> getPaginatedStudents(
            @RequestParam(defaultValue = "1") int pageNumber,
            @RequestParam(defaultValue = "10") int pageSize) {

        Pageable pageable = PageRequest.of(pageNumber - 1, pageSize);
        Page<Student> pageResult = studentRepository.findAll(pageable);

        Map<String, Object> response = new HashMap<>();
        response.put("totalRecords", pageResult.getTotalElements());
        response.put("pageNumber", pageNumber);
        response.put("pageSize", pageSize);
        response.put("data", pageResult.getContent());

        return ResponseEntity.ok(response);
    }
}`}
        </CodeBlock>
      </Section>

      {/* Repository */}
      <Section title="Repository" color="text-success">
        <CodeBlock>
          {`public interface StudentRepository extends JpaRepository<Student, Long> {
}`}
        </CodeBlock>
      </Section>

      {/* API Endpoint */}
      <Section title="API Endpoint" color="text-info">
        <ul className="list-group small">
          <li className="list-group-item">
            <code>
              GET
              http://localhost:8080/api/students/paginated?pageNumber=1&pageSize=10
            </code>
          </li>
          <li className="list-group-item">
            Retrieves students for page <strong>1</strong> with{" "}
            <strong>10</strong> records per page.
          </li>
        </ul>
      </Section>

      {/* Frontend */}
      <Section title="Frontend - React Component" color="text-warning">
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
    const response = await axios.get(
      \`http://localhost:8080/api/students/paginated?pageNumber=\${pageNumber}&pageSize=\${pageSize}\`
    );
    setStudents(response.data.data);
    setTotalRecords(response.data.totalRecords);
  };

  const totalPages = Math.ceil(totalRecords / pageSize);

  return (
    <div className="container mt-3">
      {/* Page Size Selector */}
      <div className="mb-3">
        <label className="form-label">Page Size:</label>
        <select
          className="form-select w-auto d-inline-block ms-2"
          value={pageSize}
          onChange={(e) => setPageSize(Number(e.target.value))}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
      </div>

      {/* Table */}
      <table className="table table-bordered table-hover text-center">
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

      {/* Pagination */}
      <nav>
        <ul className="pagination justify-content-center">
          <li className="page-item">
            <button
              className="page-link"
              onClick={() => setPageNumber(Math.max(pageNumber - 1, 1))}
            >
              Prev
            </button>
          </li>
          <li className="page-item disabled">
            <span className="page-link">
              Page {pageNumber} of {totalPages}
            </span>
          </li>
          <li className="page-item">
            <button
              className="page-link"
              onClick={() =>
                setPageNumber(Math.min(pageNumber + 1, totalPages))
              }
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default StudentPagination;`}
        </CodeBlock>
      </Section>

      {/* Summary */}
      <Section title="Summary" color="text-danger">
        <ul className="list-group small">
          <li className="list-group-item">
            Backend uses <code>Pageable</code> and <code>JpaRepository</code>{" "}
            for pagination.
          </li>
          <li className="list-group-item">
            Frontend allows selecting page size and navigating pages.
          </li>
          <li className="list-group-item">
            Works for any entity by updating model & API endpoint.
          </li>
        </ul>
      </Section>
    </div>
  );
}

// Reusable Section Component
function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <h5 className={`fw-bold ${color} mb-2`}>{title}</h5>
      {children}
    </section>
  );
}

// Reusable Code Block
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Javapagination;
