import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Javalanguages() {
  return (
    <div className="container my-5">
      {/* Header */}
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">Language CRUD Operation</h2>
        <p className="text-muted small">
          A step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>Language</strong> entity in Spring Boot with MySQL/PostgreSQL.
        </p>
      </div>

      {/* Step 1: SQL Table */}
      <Section title="SQL Table" color="primary">
        <CodeBlock>
          {`CREATE TABLE language (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL
);`}
        </CodeBlock>
      </Section>

      {/* Step 2: Model */}
      <Section title="Entity (Language.java)" color="success">
        <CodeBlock>
          {`@Entity
@Table(name = "language")
public class Language {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    
    private String name;

    // Getters and Setters
}`}
        </CodeBlock>
      </Section>

      {/* Step 3: Repository */}
      <Section title="Repository (LanguageRepository.java)" color="warning">
        <CodeBlock>
          {`public interface LanguageRepository extends JpaRepository<Language, Integer> {
}`}
        </CodeBlock>
      </Section>

      {/* Step 4: Service */}
      <Section title="Service (LanguageService.java)" color="info">
        <CodeBlock>
          {`@Service
public class LanguageService {

    @Autowired
    private LanguageRepository repository;

    public List<Language> getAll() {
        return repository.findAll();
    }

    public Language getById(int id) {
        return repository.findById(id).orElse(null);
    }

    public Language save(Language language) {
        return repository.save(language);
    }

    public void delete(int id) {
        repository.deleteById(id);
    }
}`}
        </CodeBlock>
      </Section>

      {/* Step 5: Controller */}
      <Section title="Controller (LanguageController.java)" color="danger">
        <CodeBlock>
          {`@RestController
@RequestMapping("/api/languages")
public class LanguageController {

    @Autowired
    private LanguageService service;

    @GetMapping
    public List<Language> getAllLanguages() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Language getLanguageById(@PathVariable int id) {
        return service.getById(id);
    }

    @PostMapping
    public Language addLanguage(@RequestBody Language language) {
        return service.save(language);
    }

    @PutMapping
    public Language updateLanguage(@RequestBody Language language) {
        return service.save(language);
    }

    @DeleteMapping("/{id}")
    public String deleteLanguage(@PathVariable int id) {
        service.delete(id);
        return "Data deleted successfully!";
    }
}`}
        </CodeBlock>
      </Section>

      {/* Step 6: API Endpoints */}
      <Section title="Example API Endpoints" color="secondary">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <code>GET http://localhost:8080/api/languages</code> – Retrieves all
            languages
          </li>
          <li className="list-group-item">
            <code>GET http://localhost:8080/api/languages/{"{id}"}</code> –
            Retrieves a language by ID
          </li>
          <li className="list-group-item">
            <code>POST http://localhost:8080/api/languages</code> – Adds a new
            language
          </li>
          <li className="list-group-item">
            <code>PUT http://localhost:8080/api/languages</code> – Updates an
            existing language
          </li>
          <li className="list-group-item">
            <code>DELETE http://localhost:8080/api/languages/{"{id}"}</code> –
            Deletes a language
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, color, children }) {
  return (
    <div className="card shadow-sm mb-4">
      <div className={`card-header text-${color} fw-bold`}>{title}</div>
      <div className="card-body">{children}</div>
    </div>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Javalanguages;
