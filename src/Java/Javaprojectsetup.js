import "bootstrap/dist/css/bootstrap.min.css";

function Javaprojectsetup() {
  return (
    <div className="container py-5 bg-light">
      <h2 className="text-center mb-5 border-bottom pb-3 text-primary fw-bold">
        🚀 Spring Boot API Project Setup
      </h2>

      {/* 1. Prerequisites */}
      <SectionBlock title="🔧 Prerequisites" color="primary">
        <CodeBlock>
          <ul className="mb-0">
            <li>Java 17+ (JDK)</li>
            <li>Spring Boot CLI (optional)</li>
            <li>IDE (IntelliJ IDEA / Eclipse / VS Code)</li>
            <li>Maven or Gradle</li>
            <li>Database: MySQL / PostgreSQL</li>
          </ul>
        </CodeBlock>
      </SectionBlock>

      {/* 2. Steps to Create Project */}
      <SectionBlock
        title="📂 Steps to Create a Spring Boot Project"
        color="success"
      >
        <CodeBlock>
          <ol className="mb-0">
            <li>
              Go to{" "}
              <a
                href="https://start.spring.io"
                target="_blank"
                rel="noreferrer"
              >
                https://start.spring.io
              </a>
            </li>
            <li>
              Select <b>Maven Project</b> / <b>Gradle Project</b>
            </li>
            <li>
              Choose <b>Java</b> and version <b>17+</b>
            </li>
            <li>
              Enter <b>Group</b> and <b>Artifact</b> name
            </li>
            <li>
              Select Dependencies:
              <ul>
                <li>Spring Web</li>
                <li>Spring Data JPA</li>
                <li>Database Driver (MySQL / PostgreSQL)</li>
                <li>Lombok (optional)</li>
              </ul>
            </li>
            <li>
              Click <b>Generate</b> to download project zip
            </li>
            <li>Extract and open in your IDE</li>
          </ol>
        </CodeBlock>
      </SectionBlock>

      {/* 3. Maven Dependencies */}
      <SectionBlock title="📦 pom.xml (Maven Dependencies)" color="warning">
        <CodeBlock>
          {`<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
  </dependency>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
  </dependency>
  <dependency>
    <groupId>mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
    <scope>runtime</scope>
  </dependency>
  <dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <scope>runtime</scope>
  </dependency>
  <dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
    <optional>true</optional>
  </dependency>
</dependencies>`}
        </CodeBlock>
      </SectionBlock>

      {/* 4. application.properties */}
      <SectionBlock title="⚙️ application.properties" color="purple">
        <CodeBlock>
          {`spring.datasource.url=jdbc:mysql://localhost:3306/demo_db
spring.datasource.username=root
spring.datasource.password=password
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect

# For PostgreSQL
# spring.datasource.url=jdbc:postgresql://localhost:5432/demo_db
# spring.datasource.username=postgres
# spring.datasource.password=password
# spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect`}
        </CodeBlock>
      </SectionBlock>

      {/* 5. Main Application Class */}
      <SectionBlock title="📘 DemoApplication.java" color="danger">
        <CodeBlock>
          {`@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}`}
        </CodeBlock>
      </SectionBlock>

      {/* 6. Simple REST Controller */}
      <SectionBlock title="🌐 Sample REST Controller" color="info">
        <CodeBlock>
          {`@RestController
@RequestMapping("/api/hello")
public class HelloController {
    @GetMapping
    public String hello() {
        return "Hello, Spring Boot API!";
    }
}`}
        </CodeBlock>
      </SectionBlock>

      {/* 7. Run Project */}
      <SectionBlock title="▶️ Running Project" color="success">
        <ul>
          <li>
            Run <code>mvn spring-boot:run</code> OR start from IDE
          </li>
          <li>
            Visit <code>http://localhost:8080/api/hello</code>
          </li>
          <li>Test APIs using Postman / Swagger</li>
        </ul>
      </SectionBlock>
    </div>
  );
}

function SectionBlock({ title, color, children }) {
  return (
    <div className={`card border-${color} shadow-sm mb-4`}>
      <div className={`card-header bg-${color} text-white fw-bold`}>
        {title}
      </div>
      <div className="card-body">{children}</div>
    </div>
  );
}

function CodeBlock({ children }) {
  return (
    <pre className="bg-dark text-success p-3 rounded overflow-auto">
      {children}
    </pre>
  );
}

export default Javaprojectsetup;
