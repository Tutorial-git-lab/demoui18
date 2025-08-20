import "bootstrap/dist/css/bootstrap.min.css";

function Javaonionarchitecture() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="h4 text-success fw-bold">
          Onion Architecture in Spring Boot API
        </h1>
        <p className="text-muted small">
          Complete CRUD example for Student entity using Onion Architecture.
        </p>
      </header>

      {/* Steps */}
      <div className="accordion" id="onionAccordion">
        {/* Step 1 */}
        <AccordionItem
          eventKey="step1"
          title="Step 1: Folder Structure"
          color="text-warning"
        >
          <CodeBlock>
            {`student-onion-architecture/
├─ domain/
│   ├─ entity/
│   │   └─ Student.java
│   ├─ valueobject/
│   │   └─ Address.java
│   └─ enums/
│       └─ Gender.java
│
├─ application/
│   ├─ dto/
│   │   └─ StudentDTO.java
│   ├─ service/
│   │   └─ StudentService.java
│   └─ repository/
│       └─ StudentRepository.java (interface)
│
├─ infrastructure/
│   └─ repository/
│       └─ StudentRepositoryImpl.java
│
├─ api/
│   └─ controller/
│       └─ StudentController.java
│
└─ Application.java`}
          </CodeBlock>
        </AccordionItem>

        {/* Step 2 */}
        <AccordionItem
          eventKey="step2"
          title="Step 2: Domain Layer"
          color="text-success"
        >
          <CodeBlock>
            {`// Student.java
@Entity
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String firstName;
    private String lastName;
    @Enumerated(EnumType.STRING)
    private Gender gender;

    @Embedded
    private Address address;
    // getters and setters
}

// Gender.java
public enum Gender {
    MALE, FEMALE, OTHER
}

// Address.java
@Embeddable
public class Address {
    private String street;
    private String city;
    private String state;
    private String zipCode;
    // getters and setters
}`}
          </CodeBlock>
        </AccordionItem>

        {/* Step 3 */}
        <AccordionItem
          eventKey="step3"
          title="Step 3: Application Layer"
          color="text-primary"
        >
          <CodeBlock>
            {`// StudentDTO.java
public class StudentDTO {
    private String firstName;
    private String lastName;
    private Gender gender;
    private Address address;
    // getters and setters
}

// StudentRepository.java (Interface)
public interface StudentRepository {
    List<Student> findAll();
    Optional<Student> findById(Long id);
    Student save(Student student);
    void deleteById(Long id);
}

// StudentService.java
@Service
public class StudentService {
    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<StudentDTO> getAllStudents() {
        return repository.findAll().stream()
            .map(s -> new StudentDTO(s.getFirstName(), s.getLastName(), s.getGender(), s.getAddress()))
            .collect(Collectors.toList());
    }

    public StudentDTO getStudentById(Long id) {
        return repository.findById(id)
            .map(s -> new StudentDTO(s.getFirstName(), s.getLastName(), s.getGender(), s.getAddress()))
            .orElse(null);
    }

    public void addStudent(StudentDTO dto) {
        Student student = new Student();
        student.setFirstName(dto.getFirstName());
        student.setLastName(dto.getLastName());
        student.setGender(dto.getGender());
        student.setAddress(dto.getAddress());
        repository.save(student);
    }

    public void updateStudent(Long id, StudentDTO dto) {
        repository.findById(id).ifPresent(student -> {
            student.setFirstName(dto.getFirstName());
            student.setLastName(dto.getLastName());
            student.setGender(dto.getGender());
            student.setAddress(dto.getAddress());
            repository.save(student);
        });
    }

    public void deleteStudent(Long id) {
        repository.deleteById(id);
    }
}`}
          </CodeBlock>
        </AccordionItem>

        {/* Step 4 */}
        <AccordionItem
          eventKey="step4"
          title="Step 4: Infrastructure Layer"
          color="text-info"
        >
          <CodeBlock>
            {`// StudentRepositoryImpl.java
@Repository
public interface StudentRepositoryImpl extends JpaRepository<Student, Long>, StudentRepository {
    // Inherits CRUD from JpaRepository
}`}
          </CodeBlock>
        </AccordionItem>

        {/* Step 5 */}
        <AccordionItem
          eventKey="step5"
          title="Step 5: API Layer"
          color="text-danger"
        >
          <CodeBlock>
            {`// StudentController.java
@RestController
@RequestMapping("/api/students")
public class StudentController {
    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    @GetMapping
    public List<StudentDTO> getAll() {
        return service.getAllStudents();
    }

    @GetMapping("/{id}")
    public ResponseEntity<StudentDTO> getById(@PathVariable Long id) {
        StudentDTO dto = service.getStudentById(id);
        return dto == null ? ResponseEntity.notFound().build() : ResponseEntity.ok(dto);
    }

    @PostMapping
    public void add(@RequestBody StudentDTO dto) {
        service.addStudent(dto);
    }

    @PutMapping("/{id}")
    public void update(@PathVariable Long id, @RequestBody StudentDTO dto) {
        service.updateStudent(id, dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteStudent(id);
    }
}

// Application.java
@SpringBootApplication
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}`}
          </CodeBlock>
        </AccordionItem>

        {/* Step 6 */}
        <AccordionItem
          eventKey="step6"
          title="Step 6: Summary"
          color="text-success"
        >
          <ul className="list-group list-group-flush small">
            <li className="list-group-item">
              Domain layer → entities, value objects, enums.
            </li>
            <li className="list-group-item">
              Application layer → DTOs, services, repository interface.
            </li>
            <li className="list-group-item">
              Infrastructure layer → repository implementation with JPA.
            </li>
            <li className="list-group-item">
              API layer → REST controllers using Spring Boot.
            </li>
            <li className="list-group-item">
              Onion principles applied: dependencies point inward, domain stays
              pure.
            </li>
          </ul>
        </AccordionItem>
      </div>
    </div>
  );
}

/* AccordionItem Component */
function AccordionItem({ eventKey, title, color, children }) {
  return (
    <div className="accordion-item mb-2 shadow-sm">
      <h2 className="accordion-header" id={`heading-${eventKey}`}>
        <button
          className={`accordion-button collapsed fw-bold ${color}`}
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse-${eventKey}`}
          aria-expanded="false"
          aria-controls={`collapse-${eventKey}`}
        >
          {title}
        </button>
      </h2>
      <div
        id={`collapse-${eventKey}`}
        className="accordion-collapse collapse"
        aria-labelledby={`heading-${eventKey}`}
        data-bs-parent="#onionAccordion"
      >
        <div className="accordion-body">{children}</div>
      </div>
    </div>
  );
}

/* CodeBlock Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border text-dark small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Javaonionarchitecture;
