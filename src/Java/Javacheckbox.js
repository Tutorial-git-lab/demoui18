import "bootstrap/dist/css/bootstrap.min.css";

function Javacheckbox() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 text-success">
          Checkbox Integration in Spring Boot API
        </h1>
        <p className="text-muted small">
          Implementing CRUD functionality for the <strong>Employee</strong>{" "}
          entity in Spring Boot with MySQL.
        </p>
      </header>

      {/* Sections */}
      <Section title="SQL Table (Employee)" variant="primary">
        <CodeBlock>
          {`CREATE TABLE employee (
    id INT AUTO_INCREMENT PRIMARY KEY,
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

      <Section title="SQL Table (EmployeeLanguages)" variant="primary">
        <CodeBlock>
          {`CREATE TABLE employee_languages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    language_id INT NOT NULL
);`}
        </CodeBlock>
      </Section>

      <Section title="Entity (Employee.java)" variant="success">
        <CodeBlock>
          {`@Entity
@Table(name = "employee")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String name;
    private String email;
    private String mobile;
    private int countryId;
    private int stateId;
    private int districtId;
    private int genderId;
    // getters and setters
}`}
        </CodeBlock>
      </Section>

      <Section title="Entity (EmployeeLanguage.java)" variant="success">
        <CodeBlock>
          {`@Entity
@Table(name = "employee_languages")
public class EmployeeLanguage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private int employeeId;
    private int languageId;
    // getters and setters
}`}
        </CodeBlock>
      </Section>

      <Section title="DTO (EmployeeDTO.java)" variant="warning">
        <CodeBlock>
          {`public class EmployeeDTO {
    private int id;
    private String name;
    private String email;
    private String mobile;
    private int countryId;
    private int stateId;
    private int districtId;
    private int genderId;
    private List<Integer> languages;
    // getters and setters
}`}
        </CodeBlock>
      </Section>

      <Section title="Repositories" variant="info">
        <CodeBlock>
          {`public interface EmployeeRepository extends JpaRepository<Employee, Integer> {}

public interface EmployeeLanguageRepository extends JpaRepository<EmployeeLanguage, Integer> {
    List<EmployeeLanguage> findByEmployeeId(int employeeId);
}`}
        </CodeBlock>
      </Section>

      <Section title="Controller (EmployeeController.java)" variant="danger">
        <CodeBlock>
          {`@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private EmployeeLanguageRepository employeeLanguageRepository;

    @GetMapping
    public List<EmployeeDTO> getEmployees() {
        List<Employee> employees = employeeRepository.findAll();
        return employees.stream().map(e -> {
            EmployeeDTO dto = new EmployeeDTO();
            BeanUtils.copyProperties(e, dto);
            List<EmployeeLanguage> langs = employeeLanguageRepository.findByEmployeeId(e.getId());
            dto.setLanguages(langs.stream().map(EmployeeLanguage::getLanguageId).collect(Collectors.toList()));
            return dto;
        }).collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public EmployeeDTO getEmployee(@PathVariable int id) {
        Employee e = employeeRepository.findById(id).orElseThrow();
        EmployeeDTO dto = new EmployeeDTO();
        BeanUtils.copyProperties(e, dto);
        List<EmployeeLanguage> langs = employeeLanguageRepository.findByEmployeeId(id);
        dto.setLanguages(langs.stream().map(EmployeeLanguage::getLanguageId).collect(Collectors.toList()));
        return dto;
    }

    @PostMapping
    public Employee addEmployee(@RequestBody EmployeeDTO dto) {
        Employee employee = new Employee();
        BeanUtils.copyProperties(dto, employee);
        Employee saved = employeeRepository.save(employee);

        dto.getLanguages().forEach(langId -> {
            employeeLanguageRepository.save(new EmployeeLanguage(0, saved.getId(), langId));
        });
        return saved;
    }

    @PutMapping
    public String updateEmployee(@RequestBody EmployeeDTO dto) {
        Employee employee = new Employee();
        BeanUtils.copyProperties(dto, employee);
        employeeRepository.save(employee);

        List<EmployeeLanguage> existing = employeeLanguageRepository.findByEmployeeId(dto.getId());
        employeeLanguageRepository.deleteAll(existing);

        dto.getLanguages().forEach(langId -> {
            employeeLanguageRepository.save(new EmployeeLanguage(0, dto.getId(), langId));
        });

        return "Data updated successfully!";
    }

    @DeleteMapping("/{id}")
    public String deleteEmployee(@PathVariable int id) {
        employeeLanguageRepository.deleteAll(employeeLanguageRepository.findByEmployeeId(id));
        employeeRepository.deleteById(id);
        return "Data deleted successfully!";
    }
}`}
        </CodeBlock>
      </Section>

      <Section title="Example API Endpoints" variant="secondary">
        <ul className="list-group list-group-flush">
          <li className="list-group-item small">
            <code>GET http://localhost:8080/api/employees</code> – Retrieves all
            employees
          </li>
          <li className="list-group-item small">
            <code>GET http://localhost:8080/api/employees/{"{id}"}</code> –
            Retrieves an employee by ID
          </li>
          <li className="list-group-item small">
            <code>POST http://localhost:8080/api/employees</code> – Adds a new
            employee
          </li>
          <li className="list-group-item small">
            <code>PUT http://localhost:8080/api/employees</code> – Updates an
            existing employee
          </li>
          <li className="list-group-item small">
            <code>DELETE http://localhost:8080/api/employees/{"{id}"}</code> –
            Deletes an employee
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Section Wrapper */
function Section({ title, variant, children }) {
  return (
    <div className="card mb-4 shadow-sm">
      <div className={`card-header text-${variant} fw-bold`}>{title}</div>
      <div className="card-body">{children}</div>
    </div>
  );
}

/* Code Block */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Javacheckbox;
