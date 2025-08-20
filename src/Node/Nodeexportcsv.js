import "bootstrap/dist/css/bootstrap.min.css";

function Nodeexportcsv() {
  return (
    <div className="container py-5 bg-light min-vh-100">
      {/* Header */}
      <header className="border-bottom pb-3 mb-4">
        <h1 className="h3 fw-bold text-primary">Export CSV in Node.js API</h1>
        <p className="text-muted small mt-1">
          Implementing <strong>CSV Export functionality</strong> for the{" "}
          <strong>Customer</strong> entity in Node.js (Express) using{" "}
          <code>json2csv</code>.
        </p>
      </header>

      {/* Step 1: Install json2csv */}
      <Section title="Install json2csv" color="text-success">
        <CodeBlock>{`npm install json2csv`}</CodeBlock>
      </Section>

      {/* Step 2: Express Route */}
      <Section title="Express Route (customers.js)" color="text-danger">
        <CodeBlock>{`const express = require("express");
const { Parser } = require("json2csv");
const router = express.Router();

// Mock data (replace with DB data)
const customers = [
  { id: 1, name: "John Doe", email: "john@example.com", mobile: "1234567890" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", mobile: "9876543210" }
];

router.get("/export", (req, res) => {
  try {
    const fields = ["id", "name", "email", "mobile"];
    const parser = new Parser({ fields });
    const csv = parser.parse(customers);

    res.header("Content-Type", "text/csv");
    res.attachment("customers.csv");
    return res.send(csv);
  } catch (err) {
    res.status(500).send("Error generating CSV");
  }
});

module.exports = router;`}</CodeBlock>
      </Section>

      {/* Step 3: Example API Endpoint */}
      <Section title="Example API Endpoint" color="text-info">
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            <code>GET http://localhost:7070/customers/export</code>
          </li>
          <li className="list-group-item">
            Exports all customers to a CSV file
          </li>
        </ul>
      </Section>

      {/* Step 4: Output Sample */}
      <Section title="Output (Sample CSV File)" color="text-warning">
        <CodeBlock>{`id,name,email,mobile
1,John Doe,john@example.com,1234567890
2,Jane Smith,jane@example.com,9876543210`}</CodeBlock>
      </Section>
    </div>
  );
}

function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <h5 className={`fw-bold mb-2 ${color}`}>{title}</h5>
      {children}
    </section>
  );
}

function CodeBlock({ children }) {
  return (
    <pre className="bg-dark text-white p-3 rounded border shadow-sm small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Nodeexportcsv;
