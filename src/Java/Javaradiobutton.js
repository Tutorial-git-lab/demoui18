import "bootstrap/dist/css/bootstrap.min.css";

function Javaradiobutton() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="h4 text-success fw-bold">
          Radio Button Integration in Spring Boot API
        </h1>
        <p className="text-muted small">
          Step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>Student</strong> entity in Spring Boot with MySQL.
        </p>
      </header>

      {/* Step 1: SQL Table */}
      <Section title="SQL Table" color="text-primary">
        <CodeBlock>
          {`CREATE TABLE student (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150),
    mobile VARCHAR(20),
    country_id INT NOT NULL,
    state_id INT NOT NULL,
    district_id INT NOT NULL,
    gender_id INT NOT NULL
);`}
        </CodeBlock>
      </Section>

      {/* Step 2: Entity */}
      <Section title="Entity (Student.java)" color="text-success">
        <CodeBlock>
          {`@Entity
@Table(name = "student")
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String name;
    private String email;
    private String mobile;

    private Integer countryId;
    private Integer stateId;
    private Integer districtId;
    private Integer genderId;

    // getters and setters
}`}
        </CodeBlock>
      </Section>

      {/* Step 3: Repository */}
      <Section title="Repository (StudentRepository.java)" color="text-warning">
        <CodeBlock>
          {`public interface StudentRepository extends JpaRepository<Student, Integer> {
}`}
        </CodeBlock>
      </Section>

      {/* Step 4: Service */}
      <Section title="Service (StudentService.java)" color="text-purple">
        <CodeBlock>
          {`@Service
public class StudentService {
    @Autowired
    private StudentRepository repository;

    public List<Student> getAll() {
        return repository.findAll();
    }

    public Student save(Student student) {
        return repository.save(student);
    }

    public Student update(Student student) {
        return repository.save(student);
    }

    public void delete(Integer id) {
        repository.deleteById(id);
    }
}`}
        </CodeBlock>
      </Section>

      {/* Step 5: Controller */}
      <Section title="Controller (StudentController.java)" color="text-danger">
        <CodeBlock>
          {`@RestController
@RequestMapping("/api/students")
public class StudentController {
    @Autowired
    private StudentService service;

    @GetMapping
    public List<Student> getStudents() {
        return service.getAll();
    }

    @PostMapping
    public Student addStudent(@RequestBody Student student) {
        return service.save(student);
    }

    @PutMapping
    public Student updateStudent(@RequestBody Student student) {
        return service.update(student);
    }

    @DeleteMapping("/{id}")
    public String deleteStudent(@PathVariable Integer id) {
        service.delete(id);
        return "Student deleted successfully!";
    }
}`}
        </CodeBlock>
      </Section>

      {/* Step 6: API Endpoints */}
      <Section title="Example API Endpoints" color="text-info">
        <ul className="list-group list-group-flush">
          <li className="list-group-item small">
            <code>GET http://localhost:8080/api/students</code> – Retrieves all
            students
          </li>
          <li className="list-group-item small">
            <code>POST http://localhost:8080/api/students</code> – Adds a new
            student
          </li>
          <li className="list-group-item small">
            <code>PUT http://localhost:8080/api/students</code> – Updates an
            existing student
          </li>
          <li className="list-group-item small">
            <code>DELETE http://localhost:8080/api/students/{"{id}"}</code> –
            Deletes a student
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
      <div className="card-header bg-light">
        <strong className={color}>{title}</strong>
      </div>
      <div className="card-body">{children}</div>
    </div>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-dark text-white p-3 rounded small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Javaradiobutton;
