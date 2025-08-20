import "bootstrap/dist/css/bootstrap.min.css";

function Javaimageupload() {
  return (
    <div className="container py-5">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="h3 text-primary fw-bold">
          Image Upload in Spring Boot API
        </h1>
        <p className="text-muted small mt-1">
          Step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>Customer</strong> entity in <strong>Spring Boot</strong> with
          MySQL.
        </p>
      </header>

      {/* Sections */}
      <Section title="SQL Table" variant="primary">
        <CodeBlock>
          {`CREATE TABLE customer (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150),
    mobile VARCHAR(20),
    image VARCHAR(250)
);`}
        </CodeBlock>
      </Section>

      <Section title="Entity (Customer.java)" variant="success">
        <CodeBlock>
          {`@Entity
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String name;
    private String email;
    private String mobile;
    private String image;

    // Getters and Setters
}`}
        </CodeBlock>
      </Section>

      <Section title="Repository (CustomerRepository.java)" variant="warning">
        <CodeBlock>
          {`public interface CustomerRepository extends JpaRepository<Customer, Integer> {
}`}
        </CodeBlock>
      </Section>

      <Section title="DTO (CustomerDTO.java)" variant="success">
        <CodeBlock>
          {`public class CustomerDTO {
    private Integer id;
    private String name;
    private String email;
    private String mobile;
    private MultipartFile image;

    // Getters and Setters
}`}
        </CodeBlock>
      </Section>

      <Section title="Service (CustomerService.java)" variant="info">
        <CodeBlock>
          {`@Service
public class CustomerService {
    @Autowired
    private CustomerRepository repository;

    @Value("\${file.upload-dir}")
    private String uploadDir;

    public List<Customer> getAll() {
        return repository.findAll();
    }

    public Customer getById(Integer id) {
        return repository.findById(id).orElse(null);
    }

    public Customer save(CustomerDTO dto) throws IOException {
        String fileName = null;
        if (dto.getImage() != null && !dto.getImage().isEmpty()) {
            fileName = UUID.randomUUID() + "_" + dto.getImage().getOriginalFilename();
            Path path = Paths.get(uploadDir, fileName);
            Files.createDirectories(path.getParent());
            Files.write(path, dto.getImage().getBytes());
        }

        Customer c = new Customer();
        c.setName(dto.getName());
        c.setEmail(dto.getEmail());
        c.setMobile(dto.getMobile());
        c.setImage(fileName);

        return repository.save(c);
    }

    public Customer update(CustomerDTO dto) throws IOException {
        Customer c = repository.findById(dto.getId()).orElseThrow();

        c.setName(dto.getName());
        c.setEmail(dto.getEmail());
        c.setMobile(dto.getMobile());

        if (dto.getImage() != null && !dto.getImage().isEmpty()) {
            if (c.getImage() != null) {
                Path oldPath = Paths.get(uploadDir, c.getImage());
                Files.deleteIfExists(oldPath);
            }
            String fileName = UUID.randomUUID() + "_" + dto.getImage().getOriginalFilename();
            Path path = Paths.get(uploadDir, fileName);
            Files.write(path, dto.getImage().getBytes());
            c.setImage(fileName);
        }

        return repository.save(c);
    }

    public void delete(Integer id) throws IOException {
        Customer c = repository.findById(id).orElseThrow();
        if (c.getImage() != null) {
            Path oldPath = Paths.get(uploadDir, c.getImage());
            Files.deleteIfExists(oldPath);
        }
        repository.deleteById(id);
    }
}`}
        </CodeBlock>
      </Section>

      <Section title="Controller (CustomerController.java)" variant="danger">
        <CodeBlock>
          {`@RestController
@RequestMapping("/api/customers")
public class CustomerController {
    @Autowired
    private CustomerService service;

    @GetMapping
    public List<Customer> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Customer getById(@PathVariable Integer id) {
        return service.getById(id);
    }

    @PostMapping
    public Customer add(@ModelAttribute CustomerDTO dto) throws IOException {
        return service.save(dto);
    }

    @PutMapping
    public Customer update(@ModelAttribute CustomerDTO dto) throws IOException {
        return service.update(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) throws IOException {
        service.delete(id);
    }
}`}
        </CodeBlock>
      </Section>

      <Section title="application.properties" variant="success">
        <CodeBlock>
          {`spring.datasource.url=jdbc:mysql://localhost:3306/demo
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update

# file upload directory
file.upload-dir=uploads`}
        </CodeBlock>
      </Section>

      <Section title="Example API Endpoints" variant="info">
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            <code>GET http://localhost:8080/api/customers</code> – Retrieves all
            customers
          </li>
          <li className="list-group-item">
            <code>GET http://localhost:8080/api/customers/{"{id}"}</code> –
            Retrieves a customer by ID
          </li>
          <li className="list-group-item">
            <code>POST http://localhost:8080/api/customers</code> – Adds a new
            customer (with image)
          </li>
          <li className="list-group-item">
            <code>PUT http://localhost:8080/api/customers</code> – Updates an
            existing customer
          </li>
          <li className="list-group-item">
            <code>DELETE http://localhost:8080/api/customers/{"{id}"}</code> –
            Deletes a customer
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Section component */
function Section({ title, variant, children }) {
  return (
    <div className="card mb-4 shadow-sm">
      <div className={`card-header text-${variant} fw-bold`}>{title}</div>
      <div className="card-body">{children}</div>
    </div>
  );
}

/* CodeBlock component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border text-dark small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Javaimageupload;
