import "bootstrap/dist/css/bootstrap.min.css";

function Javalogger() {
  return (
    <div className="container py-5">
      {/* Header */}
      <header className="border-bottom pb-3 mb-4">
        <h1 className="fw-bold text-success">Logging in Spring Boot API</h1>
        <p className="text-muted small mt-1">
          Guide to implement logging in Spring Boot using SLF4J and Logback.
          Covers logging levels, configuration, and usage in controllers.
        </p>
      </header>

      {/* Overview */}
      <Section title="Overview" color="text-success">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Spring Boot uses <b>SLF4J</b> with <b>Logback</b> by default.
          </li>
          <li className="list-group-item">
            Supports multiple log levels: TRACE, DEBUG, INFO, WARN, ERROR.
          </li>
          <li className="list-group-item">
            Logs can be written to console, files, or external providers (e.g.,
            ELK, Splunk, Cloud).
          </li>
        </ul>
      </Section>

      {/* application.properties */}
      <Section
        title="Configure Logging in application.properties"
        color="text-primary"
      >
        <CodeBlock>
          {`# Set logging level for the entire app
logging.level.root=INFO

# Set logging level for a package
logging.level.com.example.demo=DEBUG

# Log file configuration
logging.file.name=logs/app.log
logging.pattern.console=%d{yyyy-MM-dd HH:mm:ss} - %msg%n`}
        </CodeBlock>
      </Section>

      {/* Controller Example */}
      <Section title="Inject Logger in Controller" color="text-warning">
        <CodeBlock>
          {`import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class StudentController {

    private static final Logger logger = LoggerFactory.getLogger(StudentController.class);

    @GetMapping("/students")
    public String getStudents() {
        logger.info("Fetching all students");
        try {
            logger.debug("Inside getStudents method");
            return "Student1, Student2";
        } catch (Exception ex) {
            logger.error("Error fetching students", ex);
            return "Error occurred";
        }
    }
}`}
        </CodeBlock>
      </Section>

      {/* Logging Levels */}
      <Section title="Logging Levels" color="text-danger">
        <CodeBlock>
          {`logger.trace("Trace level message");
logger.debug("Debug level message");
logger.info("Info level message");
logger.warn("Warning level message");
logger.error("Error level message");`}
        </CodeBlock>
      </Section>

      {/* External Options */}
      <Section title="External Logging Options" color="text-info">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <b>Logback</b> (default in Spring Boot)
          </li>
          <li className="list-group-item">
            <b>Log4j2</b> (alternative logging framework)
          </li>
          <li className="list-group-item">
            <b>Centralized Logging</b> with ELK, Splunk, or Graylog
          </li>
          <li className="list-group-item">
            <b>Cloud Logging</b> with AWS CloudWatch, Azure Monitor, or GCP
            Logging
          </li>
        </ul>
      </Section>

      {/* Summary */}
      <Section title="Summary" color="text-purple">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Spring Boot uses SLF4J with Logback for flexible logging.
          </li>
          <li className="list-group-item">
            Configure log levels in <code>application.properties</code> or{" "}
            <code>logback-spring.xml</code>.
          </li>
          <li className="list-group-item">
            Supports console, file, and external logging systems.
          </li>
        </ul>
      </Section>
    </div>
  );
}

function Section({ title, color, children }) {
  return (
    <section className="mb-5">
      <h5 className={`fw-bold mb-3 ${color}`}>{title}</h5>
      {children}
    </section>
  );
}

function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border">
      <code>{children}</code>
    </pre>
  );
}

export default Javalogger;
