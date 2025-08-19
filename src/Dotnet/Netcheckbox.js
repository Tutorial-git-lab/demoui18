import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netcheckbox() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 fw-bold text-primary">
          Checkbox Integration in .NET Core API
        </h1>
        <p className="text-muted small">
          Step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>Employee</strong> entity in .NET Core with SQL Server.
        </p>
      </header>

      {/* Step 1: SQL Tables */}
      <Section title="SQL Table: Employee" color="text-primary">
        <CodeBlock>
          {`CREATE TABLE Employee (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL,
    Email NVARCHAR(150),
    Mobile NVARCHAR(20),
    CountryId INT NOT NULL,
    StateId INT NOT NULL,
    DistrictId INT NOT NULL,
    GenderId INT NOT NULL
);`}
        </CodeBlock>
      </Section>

      <Section title="SQL Table: EmployeeLanguages" color="text-primary">
        <CodeBlock>
          {`CREATE TABLE EmployeeLanguages (
    Id INT PRIMARY KEY IDENTITY(1,1),
    EmployeeId INT NOT NULL,
    LanguageId INT NOT NULL
);`}
        </CodeBlock>
      </Section>

      {/* Step 2: Models */}
      <Section title="Model: Employee.cs" color="text-success">
        <CodeBlock>
          {`public class Employee
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Email { get; set; }
    public string Mobile { get; set; }
    public int CountryId { get; set; }
    public int StateId { get; set; }
    public int DistrictId { get; set; }
    public int GenderId { get; set; }
}`}
        </CodeBlock>
      </Section>

      <Section title="Model: EmployeeLanguage.cs" color="text-success">
        <CodeBlock>
          {`public class EmployeeLanguage
{
    public int Id { get; set; }
    public int EmployeeId { get; set; }
    public int LanguageId { get; set; }
}`}
        </CodeBlock>
      </Section>

      {/* Step 3: DbContext */}
      <Section title="DbContext (AppDbContext.cs)" color="text-warning">
        <CodeBlock>
          {`public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<Employee> Employees { get; set; }
    public DbSet<EmployeeLanguage> EmployeeLanguages { get; set; }    
}`}
        </CodeBlock>
      </Section>

      {/* Step 4: DTO */}
      <Section title="DTO: EmployeeDTO.cs" color="text-success">
        <CodeBlock>
          {`public class EmployeeDTO
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Email { get; set; }
    public string Mobile { get; set; }
    public int CountryId { get; set; }
    public int StateId { get; set; }
    public int DistrictId { get; set; }
    public int GenderId { get; set; }
    public List<int> Languages { get; set; }
}`}
        </CodeBlock>
      </Section>

      {/* Step 5: EF Migrations */}
      <Section title="Entity Framework Migrations" color="text-info">
        <ul className="list-group list-group-flush">
          <li className="list-group-item small">
            Open <b>Package Manager Console</b>
          </li>
          <li className="list-group-item small">
            <code>Add-Migration EmployeeAndEmployeeLanguageTable</code>
          </li>
          <li className="list-group-item small">
            <code>Update-Database</code>
          </li>
        </ul>
      </Section>

      {/* Step 6: Controller */}
      <Section title="Controller (EmployeesController.cs)" color="text-danger">
        <CodeBlock>
          {/* Paste the EmployeesController.cs code here */}
        </CodeBlock>
      </Section>

      {/* Step 7: API Endpoints */}
      <Section title="Example API Endpoints" color="text-secondary">
        <ul className="list-group list-group-flush">
          <li className="list-group-item small">
            <code>GET https://localhost:7070/api/employees</code> – Retrieves
            all employees
          </li>
          <li className="list-group-item small">
            <code>GET https://localhost:7070/api/employees/{"{id}"}</code> –
            Retrieves an employee by ID
          </li>
          <li className="list-group-item small">
            <code>POST https://localhost:7070/api/employees</code> – Adds a new
            employee
          </li>
          <li className="list-group-item small">
            <code>PUT https://localhost:7070/api/employees</code> – Updates an
            existing employee
          </li>
          <li className="list-group-item small">
            <code>DELETE https://localhost:7070/api/employees/{"{id}"}</code> –
            Deletes an employee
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

export default Netcheckbox;
