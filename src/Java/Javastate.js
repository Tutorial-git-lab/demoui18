import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Javastate() {
  return (
    <div className="container py-4">
      {/* Header */}
      <div className="text-center mb-4">
        <h1 className="fw-bold text-primary">State CRUD Operation</h1>
        <p className="text-muted small">
          Step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>State</strong> entity in Spring Boot with MySQL/PostgreSQL.
        </p>
      </div>

      {/* Step 1: SQL Table */}
      <Section title="SQL Table" variant="primary">
        <CodeBlock>
          {`CREATE TABLE state (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    country_id BIGINT NOT NULL
);`}
        </CodeBlock>
      </Section>

      {/* Step 2: Entity */}
      <Section title="Entity (State.java)" variant="success">
        <CodeBlock>
          {`@Entity
@Table(name = "state")
public class State {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private Long countryId;

    // Getters and Setters
}`}
        </CodeBlock>
      </Section>

      {/* Step 3: Repository */}
      <Section title="Repository (StateRepository.java)" variant="warning">
        <CodeBlock>
          {`public interface StateRepository extends JpaRepository<State, Long> {
}`}
        </CodeBlock>
      </Section>

      {/* Step 4: Service */}
      <Section title="Service (StateService.java)" variant="info">
        <CodeBlock>
          {`@Service
public class StateService {

    @Autowired
    private StateRepository repository;

    public List<State> getAllStates() {
        return repository.findAll();
    }

    public State getStateById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public State saveState(State state) {
        return repository.save(state);
    }

    public void deleteState(Long id) {
        repository.deleteById(id);
    }
}`}
        </CodeBlock>
      </Section>

      {/* Step 5: Controller */}
      <Section title="Controller (StateController.java)" variant="danger">
        <CodeBlock>
          {`@RestController
@RequestMapping("/api/states")
public class StateController {

    @Autowired
    private StateService service;

    @GetMapping
    public List<State> getStates() {
        return service.getAllStates();
    }

    @GetMapping("/{id}")
    public State getState(@PathVariable Long id) {
        return service.getStateById(id);
    }

    @PostMapping
    public State addState(@RequestBody State state) {
        return service.saveState(state);
    }

    @PutMapping
    public State updateState(@RequestBody State state) {
        return service.saveState(state);
    }

    @DeleteMapping("/{id}")
    public String deleteState(@PathVariable Long id) {
        service.deleteState(id);
        return "State deleted successfully!";
    }
}`}
        </CodeBlock>
      </Section>

      {/* Step 6: API Endpoints */}
      <Section title="Example API Endpoints" variant="secondary">
        <ul className="list-group">
          <li className="list-group-item">
            <code>GET http://localhost:8080/api/states</code> – Retrieves all
            states
          </li>
          <li className="list-group-item">
            <code>GET http://localhost:8080/api/states/{"{id}"}</code> –
            Retrieves a state by ID
          </li>
          <li className="list-group-item">
            <code>POST http://localhost:8080/api/states</code> – Adds a new
            state
          </li>
          <li className="list-group-item">
            <code>PUT http://localhost:8080/api/states</code> – Updates an
            existing state
          </li>
          <li className="list-group-item">
            <code>DELETE http://localhost:8080/api/states/{"{id}"}</code> –
            Deletes a state
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, variant, children }) {
  return (
    <div className="mb-4">
      <div className={`alert alert-${variant} fw-bold py-2`}>{title}</div>
      {children}
    </div>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border">
      <code>{children}</code>
    </pre>
  );
}

export default Javastate;
