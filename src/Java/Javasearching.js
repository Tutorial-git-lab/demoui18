import "bootstrap/dist/css/bootstrap.min.css";

function Javasearching() {
  return (
    <div className="container my-5">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="h4 fw-bold text-danger">
          🔍 Search Functionality in Spring Boot API
        </h1>
        <p className="text-muted small">
          Guide to implement <strong>search functionality</strong> for any
          entity like <strong>Student</strong> and <strong>Employee</strong>{" "}
          using a Spring Boot API and React.
        </p>
      </header>

      {/* Section 1 */}
      <Section title="Backend - Controller" color="text-danger">
        <CodeBlock>
          {`@RestController
@RequestMapping("/api/students")
public class StudentController {
    
    @Autowired
    private StudentRepository studentRepository;

    @GetMapping("/search")
    public List<Student> search(@RequestParam(required = false) String query) {
        if (query == null || query.isEmpty()) {
            return studentRepository.findAll();
        }
        return studentRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(query, query);
    }
}`}
        </CodeBlock>
      </Section>

      {/* Section 2 */}
      <Section title="Repository" color="text-primary">
        <CodeBlock>
          {`public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(String name, String email);
}`}
        </CodeBlock>
      </Section>

      {/* Section 3 */}
      <Section title="API Endpoint" color="text-success">
        <ul className="list-group mb-3">
          <li className="list-group-item">
            <code className="bg-light p-1 rounded">
              GET http://localhost:8080/api/students/search?query=John
            </code>{" "}
            <span className="badge bg-success ms-2">
              Retrieves matching students
            </span>
          </li>
        </ul>
      </Section>

      {/* Section 4 */}
      <Section title="Frontend - React Component" color="text-warning">
        <CodeBlock>
          {`import React, { useState, useEffect } from "react";
import axios from "axios";

function StudentSearch() {
  const [query, setQuery] = useState("");
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const response = await axios.get("http://localhost:8080/api/students");
    setStudents(response.data);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    const response = await axios.get(\`http://localhost:8080/api/students/search?query=\${query}\`);
    setStudents(response.data);
  };

  return (
    <div className="card shadow-sm p-3">
      <form onSubmit={handleSearch} className="d-flex mb-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="form-control me-2"
          placeholder="Search by name or email"
        />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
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
  );
}

export default StudentSearch;`}
        </CodeBlock>
      </Section>

      {/* Section 5 */}
      <Section title="Summary" color="text-purple">
        <ul className="list-group">
          <li className="list-group-item">
            ✅ Backend uses Spring Data JPA query methods.
          </li>
          <li className="list-group-item">
            ✅ React component makes API calls dynamically.
          </li>
          <li className="list-group-item">
            ✅ Works for any entity (Student, Employee, Customer, etc.).
          </li>
        </ul>
      </Section>
    </div>
  );
}

function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <h5 className={`fw-bold mb-2 ${color}`}>{title}</h5>
      {children}
    </section>
  );
}

function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border border-secondary-subtle overflow-auto small">
      <code>{children}</code>
    </pre>
  );
}

export default Javasearching;
