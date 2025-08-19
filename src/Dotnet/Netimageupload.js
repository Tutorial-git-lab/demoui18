import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netimageupload() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 fw-bold text-primary">
          Image Upload in .NET Core API
        </h1>
        <p className="text-muted small">
          Step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>Customer</strong> entity in .NET Core with SQL Server.
        </p>
      </header>

      {/* SQL Table */}
      <Section title="SQL Table" color="text-info">
        <CodeBlock>
          {`CREATE TABLE Customer 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(150) NOT NULL,
    Email NVARCHAR(150),
    Mobile NVARCHAR(20),
    Image NVARCHAR(250)
);`}
        </CodeBlock>
      </Section>

      {/* Model */}
      <Section title="Model (Customer.cs)" color="text-success">
        <CodeBlock>
          {`public class Customer
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Email { get; set; }
    public string Mobile { get; set; }
    public string Image { get; set; }
}`}
        </CodeBlock>
      </Section>

      {/* DbContext */}
      <Section title="DbContext (AppDbContext.cs)" color="text-warning">
        <CodeBlock>
          {`public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<Customer> Customers { get; set; }
}`}
        </CodeBlock>
      </Section>

      {/* DTO */}
      <Section title="DTO (CustomerDTO.cs)" color="text-success">
        <CodeBlock>
          {`public class CustomerDTO
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Email { get; set; }
    public string Mobile { get; set; }
    public IFormFile Image { get; set; }
}`}
        </CodeBlock>
      </Section>

      {/* EF Migrations */}
      <Section title="Entity Framework Migrations" color="text-purple">
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            Open <b>Package Manager Console</b>
          </li>
          <li className="list-group-item">
            Run:{" "}
            <code className="bg-light px-1 rounded">
              Add-Migration CustomerTable
            </code>
          </li>
          <li className="list-group-item">
            Run: <code className="bg-light px-1 rounded">Update-Database</code>
          </li>
        </ul>
      </Section>

      {/* Controller */}
      <Section title="Controller (CustomersController.cs)" color="text-danger">
        <CodeBlock>
          {`[Route("api/[controller]")]
[ApiController]
public class CustomersController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly IWebHostEnvironment _env;

    public CustomersController(AppDbContext context, IWebHostEnvironment env)
    {
        _context = context;
        _env = env;
    }

    // CRUD operations including image upload
}`}
        </CodeBlock>
      </Section>

      {/* Program.cs */}
      <Section title="Program.cs" color="text-success">
        <CodeBlock>app.UseStaticFiles();</CodeBlock>
      </Section>

      {/* API Endpoints */}
      <Section title="Example API Endpoints" color="text-primary">
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            <code className="bg-light px-1 rounded">
              GET https://localhost:7070/api/customers
            </code>{" "}
            – Retrieves all customers
          </li>
          <li className="list-group-item">
            <code className="bg-light px-1 rounded">
              GET https://localhost:7070/api/customers/{"{id}"}
            </code>{" "}
            – Retrieves a customer by ID
          </li>
          <li className="list-group-item">
            <code className="bg-light px-1 rounded">
              POST https://localhost:7070/api/customers
            </code>{" "}
            – Adds a new customer
          </li>
          <li className="list-group-item">
            <code className="bg-light px-1 rounded">
              PUT https://localhost:7070/api/customers
            </code>{" "}
            – Updates an existing customer
          </li>
          <li className="list-group-item">
            <code className="bg-light px-1 rounded">
              DELETE https://localhost:7070/api/customers/{"{id}"}
            </code>{" "}
            – Deletes a customer
          </li>
        </ul>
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

export default Netimageupload;
