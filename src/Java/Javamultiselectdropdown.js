import "bootstrap/dist/css/bootstrap.min.css";

function Javamultiselectdropdown() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="border-bottom pb-3 mb-4">
        <h1 className="h4 fw-bold text-primary">
          Multiselect Dropdown Integration in Java (Spring Boot + JPA)
        </h1>
        <p className="text-muted small">
          Implementing CRUD functionality for the <strong>Employee</strong>{" "}
          entity with multiselect dropdown for Languages.
        </p>
      </header>

      {/* SQL Schema */}
      <Section title="SQL Table (Employee)" color="text-primary">
        <CodeBlock>
          {`CREATE TABLE Employee (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(150),
    Mobile VARCHAR(20),
    CountryId INT NOT NULL,
    StateId INT NOT NULL,
    DistrictId INT NOT NULL,
    GenderId INT NOT NULL
);`}
        </CodeBlock>
      </Section>

      <Section title="SQL Table (EmployeeLanguages)" color="text-primary">
        <CodeBlock>
          {`CREATE TABLE EmployeeLanguages (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    EmployeeId INT NOT NULL,
    LanguageId INT NOT NULL,
    FOREIGN KEY (EmployeeId) REFERENCES Employee(Id)
);`}
        </CodeBlock>
      </Section>

      {/* Java Models */}
      <Section title="Model (Employee.java)" color="text-success">
        <CodeBlock>
          {`@Entity
@Table(name = "Employee")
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

    @OneToMany(mappedBy = "employee", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<EmployeeLanguage> languages = new ArrayList<>();
}`}
        </CodeBlock>
      </Section>

      <Section title="Model (EmployeeLanguage.java)" color="text-success">
        <CodeBlock>
          {`@Entity
@Table(name = "EmployeeLanguages")
public class EmployeeLanguage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private int languageId;

    @ManyToOne
    @JoinColumn(name = "EmployeeId")
    private Employee employee;
}`}
        </CodeBlock>
      </Section>

      <Section title="DTO (EmployeeDTO.java)" color="text-success">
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
}`}
        </CodeBlock>
      </Section>

      {/* Repository */}
      <Section title="Repository Interfaces" color="text-warning">
        <CodeBlock>
          {`public interface EmployeeRepository extends JpaRepository<Employee, Integer> { }
public interface EmployeeLanguageRepository extends JpaRepository<EmployeeLanguage, Integer> { }`}
        </CodeBlock>
      </Section>

      {/* Controller */}
      <Section title="Controller (EmployeeController.java)" color="text-danger">
        <CodeBlock>
          {`@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
    
    @Autowired
    private EmployeeRepository employeeRepo;

    @Autowired
    private EmployeeLanguageRepository languageRepo;

    @GetMapping
    public List<EmployeeDTO> getAllEmployees() {
        return employeeRepo.findAll().stream().map(e -> {
            EmployeeDTO dto = new EmployeeDTO();
            dto.setId(e.getId());
            dto.setName(e.getName());
            dto.setEmail(e.getEmail());
            dto.setMobile(e.getMobile());
            dto.setCountryId(e.getCountryId());
            dto.setStateId(e.getStateId());
            dto.setDistrictId(e.getDistrictId());
            dto.setGenderId(e.getGenderId());
            dto.setLanguages(e.getLanguages().stream()
                              .map(EmployeeLanguage::getLanguageId)
                              .collect(Collectors.toList()));
            return dto;
        }).collect(Collectors.toList());
    }

    @PostMapping
    public Employee addEmployee(@RequestBody EmployeeDTO dto) {
        Employee emp = new Employee();
        emp.setName(dto.getName());
        emp.setEmail(dto.getEmail());
        emp.setMobile(dto.getMobile());
        emp.setCountryId(dto.getCountryId());
        emp.setStateId(dto.getStateId());
        emp.setDistrictId(dto.getDistrictId());
        emp.setGenderId(dto.getGenderId());

        List<EmployeeLanguage> langs = dto.getLanguages().stream()
            .map(langId -> {
                EmployeeLanguage el = new EmployeeLanguage();
                el.setLanguageId(langId);
                el.setEmployee(emp);
                return el;
            }).collect(Collectors.toList());

        emp.setLanguages(langs);
        return employeeRepo.save(emp);
    }
}`}
        </CodeBlock>
      </Section>

      {/* Example API */}
      <Section title="Example API Endpoints" color="text-info">
        <ul className="list-group">
          <li className="list-group-item small">
            <code>GET http://localhost:8080/api/employees</code> – Retrieves all
            employees
          </li>
          <li className="list-group-item small">
            <code>POST http://localhost:8080/api/employees</code> – Adds a new
            employee with multiple languages
          </li>
        </ul>
      </Section>
    </div>
  );
}

// Reusable section
function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <h6 className={`fw-bold mb-2 ${color}`}>{title}</h6>
      {children}
    </section>
  );
}

// Code block style
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border small overflow-auto">
      {children}
    </pre>
  );
}

export default Javamultiselectdropdown;
