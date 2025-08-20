import "bootstrap/dist/css/bootstrap.min.css";

function Javaexportcsv() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 text-success fw-bold">
          Export CSV in Spring Boot API
        </h1>
        <p className="text-muted small">
          Implementing <strong>CSV Export functionality</strong> for the{" "}
          <strong>Customer</strong> entity in Spring Boot with MySQL.
        </p>
      </header>

      {/* Step 1: Controller */}
      <Section title="Controller (CustomerController.java)" color="text-danger">
        <CodeBlock>
          {`@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    @Autowired
    private CustomerRepository customerRepository;

    @GetMapping("/export")
    public void exportToCSV(HttpServletResponse response) throws IOException {
        response.setContentType("text/csv");
        String headerKey = "Content-Disposition";
        String headerValue = "attachment; filename=customers.csv";
        response.setHeader(headerKey, headerValue);

        List<Customer> customers = customerRepository.findAll();

        PrintWriter writer = response.getWriter();
        writer.println("Id,Name,Email,Mobile");

        for (Customer customer : customers) {
            writer.println(customer.getId() + "," 
                         + customer.getName() + "," 
                         + customer.getEmail() + "," 
                         + customer.getMobile());
        }

        writer.flush();
        writer.close();
    }
}`}
        </CodeBlock>
      </Section>

      {/* Step 2: API Endpoint */}
      <Section title="Example API Endpoint" color="text-primary">
        <ul className="list-unstyled ps-3">
          <li className="mb-1">
            <code className="bg-light px-2 py-1 rounded d-inline-block">
              GET http://localhost:8080/api/customers/export
            </code>
          </li>
          <li>Exports all customers to a CSV file</li>
        </ul>
      </Section>

      {/* Step 3: Sample CSV Output */}
      <Section title="Output (Sample CSV File)" color="text-purple">
        <CodeBlock>
          {`Id,Name,Email,Mobile
1,John Doe,john@example.com,1234567890
2,Jane Smith,jane@example.com,9876543210`}
        </CodeBlock>
      </Section>
    </div>
  );
}

function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <h5 className={`${color} fw-semibold mb-2`}>{title}</h5>
      {children}
    </section>
  );
}

function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border border-secondary shadow-sm overflow-auto small">
      <code>{children}</code>
    </pre>
  );
}

export default Javaexportcsv;
