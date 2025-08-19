import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netexportcsv() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 fw-bold text-primary">Export CSV in .Net Core API</h1>
        <p className="text-muted small">
          Step-by-step guide to implementing{" "}
          <strong>CSV Export functionality</strong> for the{" "}
          <strong>Customer</strong> entity in .NET Core with SQL Server.
        </p>
      </header>

      {/* Controller Section */}
      <Section title="Controller (CustomersController.cs)" color="text-danger">
        <CodeBlock>
          {`[Route("api/[controller]")]
[ApiController]
public class CustomersController : ControllerBase
{
    private readonly AppDbContext _context;

    public CustomersController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("export")]
    public IActionResult ExportCsv()
    {
        var csv = new StringBuilder();
        csv.AppendLine("Id, Name, Email, Mobile");
        var students = _context.Students.ToList();

        foreach (var student in students)
        {
            csv.AppendLine($"{student.Id}, {student.Name}, {student.Email}, {student.Mobile}");
        }

        var bytes = Encoding.UTF8.GetBytes(csv.ToString());
        return File(bytes, "text/csv", "students.csv");
    }
}`}
        </CodeBlock>
      </Section>

      {/* API Endpoint Section */}
      <Section title="Example API Endpoint" color="text-primary">
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            <code className="bg-light px-1 rounded">
              GET https://localhost:7070/api/customers/ExportCsv
            </code>{" "}
            – Exports all customers to CSV file
          </li>
        </ul>
      </Section>

      {/* Output Section */}
      <Section title="Output (Sample CSV File)" color="text-purple">
        <CodeBlock>
          {`Id, Name, Email, Mobile
1, John Doe, john@example.com, 1234567890
2, Jane Smith, jane@example.com, 9876543210`}
        </CodeBlock>
      </Section>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, color, children }) {
  return (
    <div className="card mb-4 shadow-sm">
      <div className={`card-header fw-bold ${color}`}>{title}</div>
      <div className="card-body">{children}</div>
    </div>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Netexportcsv;
