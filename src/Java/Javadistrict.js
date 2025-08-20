import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Javadistrict() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h2 className="fw-bold text-success">District CRUD Operation</h2>
        <p className="text-muted small">
          Step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>District</strong> entity in <b>Spring Boot</b> with
          MySQL/PostgreSQL.
        </p>
      </header>

      {/* Step 1: SQL Table */}
      <Section title="SQL Table" color="text-success">
        <CodeBlock>
          {`CREATE TABLE district (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    country_id INT NOT NULL,
    state_id INT NOT NULL
);`}
        </CodeBlock>
      </Section>

      {/* Step 2: Entity */}
      <Section title="Entity (District.java)" color="text-primary">
        <CodeBlock>
          {`import jakarta.persistence.*;

@Entity
@Table(name = "district")
public class District {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;
    private int countryId;
    private int stateId;

    // Getters and Setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public int getCountryId() { return countryId; }
    public void setCountryId(int countryId) { this.countryId = countryId; }

    public int getStateId() { return stateId; }
    public void setStateId(int stateId) { this.stateId = stateId; }
}`}
        </CodeBlock>
      </Section>

      {/* Step 3: Repository */}
      <Section title="Repository (DistrictRepository.java)" color="text-info">
        <CodeBlock>
          {`import org.springframework.data.jpa.repository.JpaRepository;

public interface DistrictRepository extends JpaRepository<District, Integer> {
}`}
        </CodeBlock>
      </Section>

      {/* Step 4: Service */}
      <Section title="Service (DistrictService.java)" color="text-purple">
        <CodeBlock>
          {`import java.util.List;

public interface DistrictService {
    List<District> getAllDistricts();
    District getDistrictById(int id);
    District saveDistrict(District district);
    District updateDistrict(District district);
    void deleteDistrict(int id);
}`}
        </CodeBlock>
      </Section>

      {/* Service Implementation */}
      <Section
        title="Service Implementation (DistrictServiceImpl.java)"
        color="text-secondary"
      >
        <CodeBlock>
          {`@Service
public class DistrictServiceImpl implements DistrictService {

    @Autowired
    private DistrictRepository repository;

    @Override
    public List<District> getAllDistricts() {
        return repository.findAll();
    }

    @Override
    public District getDistrictById(int id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public District saveDistrict(District district) {
        return repository.save(district);
    }

    @Override
    public District updateDistrict(District district) {
        return repository.save(district);
    }

    @Override
    public void deleteDistrict(int id) {
        repository.deleteById(id);
    }
}`}
        </CodeBlock>
      </Section>

      {/* Step 5: Controller */}
      <Section title="Controller (DistrictController.java)" color="text-danger">
        <CodeBlock>
          {`@RestController
@RequestMapping("/api/districts")
public class DistrictController {

    @Autowired
    private DistrictService service;

    @GetMapping
    public List<District> getAllDistricts() {
        return service.getAllDistricts();
    }

    @GetMapping("/{id}")
    public District getDistrict(@PathVariable int id) {
        return service.getDistrictById(id);
    }

    @PostMapping
    public District addDistrict(@RequestBody District district) {
        return service.saveDistrict(district);
    }

    @PutMapping
    public District updateDistrict(@RequestBody District district) {
        return service.updateDistrict(district);
    }

    @DeleteMapping("/{id}")
    public String deleteDistrict(@PathVariable int id) {
        service.deleteDistrict(id);
        return "District deleted successfully!";
    }
}`}
        </CodeBlock>
      </Section>

      {/* Step 6: API Endpoints */}
      <Section title="Example API Endpoints" color="text-warning">
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            <code>GET http://localhost:8080/api/districts</code> – Retrieves all
            districts
          </li>
          <li className="list-group-item">
            <code>GET http://localhost:8080/api/districts/{"{id}"}</code> –
            Retrieves a district by ID
          </li>
          <li className="list-group-item">
            <code>POST http://localhost:8080/api/districts</code> – Adds a new
            district
          </li>
          <li className="list-group-item">
            <code>PUT http://localhost:8080/api/districts</code> – Updates an
            existing district
          </li>
          <li className="list-group-item">
            <code>DELETE http://localhost:8080/api/districts/{"{id}"}</code> –
            Deletes a district
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <h5 className={`fw-bold mb-2 ${color}`}>{title}</h5>
      {children}
    </section>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light border rounded p-3 shadow-sm overflow-auto small">
      <code>{children}</code>
    </pre>
  );
}

export default Javadistrict;
