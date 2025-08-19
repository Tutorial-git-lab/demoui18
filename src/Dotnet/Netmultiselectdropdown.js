import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netmultiselectdropdown() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="h4 fw-bold text-primary">
          Multiselect Dropdown Integration in .NET Core API
        </h1>
        <p className="text-muted small">
          Step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>Employee</strong> entity in .NET Core with SQL Server.
        </p>
      </header>

      {/* Sections */}
      <Section title="SQL Table: Employee" color="primary">
        <CodeBlock>{`CREATE TABLE Employee (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL,
    Email NVARCHAR(150),
    Mobile NVARCHAR(20),
    CountryId INT NOT NULL,
    StateId INT NOT NULL,
    DistrictId INT NOT NULL,
    GenderId INT NOT NULL
);`}</CodeBlock>
      </Section>

      <Section title="SQL Table: EmployeeLanguages" color="primary">
        <CodeBlock>{`CREATE TABLE EmployeeLanguages (
    Id INT PRIMARY KEY IDENTITY(1,1),
    EmployeeId INT NOT NULL,
    LanguageId INT NOT NULL
);`}</CodeBlock>
      </Section>

      <Section title="Model: Employee.cs" color="success">
        <CodeBlock>{`public class Employee
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Email { get; set; }
    public string Mobile { get; set; }
    public int CountryId { get; set; }
    public int StateId { get; set; }
    public int DistrictId { get; set; }
    public int GenderId { get; set; }
}`}</CodeBlock>
      </Section>

      <Section title="Model: EmployeeLanguage.cs" color="success">
        <CodeBlock>{`public class EmployeeLanguage
{
    public int Id { get; set; }
    public int EmployeeId { get; set; }
    public int LanguageId { get; set; }
}`}</CodeBlock>
      </Section>

      <Section title="DbContext: AppDbContext.cs" color="warning">
        <CodeBlock>{`public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<Employee> Employees { get; set; }
    public DbSet<EmployeeLanguage> EmployeeLanguages { get; set; }    
}`}</CodeBlock>
      </Section>

      <Section title="DTO: EmployeeDTO.cs" color="success">
        <CodeBlock>{`public class EmployeeDTO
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
}`}</CodeBlock>
      </Section>

      <Section title="Entity Framework Migrations" color="purple">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Open <strong>Package Manager Console</strong>
          </li>
          <li className="list-group-item">
            Run: <code>Add-Migration EmployeeAndEmployeeLanguageTable</code>
          </li>
          <li className="list-group-item">
            Run: <code>Update-Database</code>
          </li>
        </ul>
      </Section>

      <Section title="Controller: EmployeesController.cs" color="danger">
        <CodeBlock>{`[Route("api/[controller]")]
[ApiController]
public class EmployeesController : ControllerBase
{
    private readonly AppDbContext _context;
    public EmployeesController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetEmployees()
    {
        var employees = _context.Employees.Select(e => new
        {
            e.Id, e.Name, e.Email, e.Mobile,
            e.CountryId, e.StateId, e.DistrictId, e.GenderId,
            Languages = _context.EmployeeLanguages.Where(x => x.EmployeeId == e.Id).ToList()
        }).ToList();
        return Ok(employees);
    }

    [HttpGet("{id}")]
    public IActionResult GetEmployee(int id)
    {
        var employee = _context.Employees.Where(e => e.Id == id).Select(e => new
        {
            e.Id, e.Name, e.Email, e.Mobile,
            e.CountryId, e.StateId, e.DistrictId, e.GenderId,
            Languages = _context.EmployeeLanguages.Where(x=>x.EmployeeId == id).ToList()
        }).FirstOrDefault();
        return Ok(employee);
    }

    [HttpPost]
    public IActionResult AddEmployee([FromBody] EmployeeDTO employeedto)
    {
        var employee = new Employee
        {
            Name = employeedto.Name, Email = employeedto.Email, Mobile = employeedto.Mobile,
            CountryId = employeedto.CountryId, StateId = employeedto.StateId,
            DistrictId = employeedto.DistrictId, GenderId = employeedto.GenderId
        };
        _context.Employees.Add(employee);
        _context.SaveChanges();

        foreach (var langId in employeedto.Languages)
        {
            _context.EmployeeLanguages.Add(new EmployeeLanguage
            {
                EmployeeId = employee.Id,
                LanguageId = langId
            });
        }
        _context.SaveChanges();
        return Ok(employee);
    }

    [HttpPut]
    public IActionResult UpdateEmployee(EmployeeDTO employeedto)
    {
        var employee = new Employee
        {
            Id = employeedto.Id, Name = employeedto.Name, Email = employeedto.Email,
            Mobile = employeedto.Mobile, CountryId = employeedto.CountryId,
            StateId = employeedto.StateId, DistrictId = employeedto.DistrictId,
            GenderId = employeedto.GenderId
        };
        _context.Employees.Update(employee);
        _context.SaveChanges();

        var existingLanguages = _context.EmployeeLanguages.Where(el => el.EmployeeId == employeedto.Id).ToList();
        _context.EmployeeLanguages.RemoveRange(existingLanguages);

        foreach (var langId in employeedto.Languages)
        {
            _context.EmployeeLanguages.Add(new EmployeeLanguage
            {
                EmployeeId = employeedto.Id,
                LanguageId = langId
            });
        }
        _context.SaveChanges();
        return Ok("Data updated successfully!");
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteEmployeeById(int id)
    {
        var employee = _context.Employees.Find(id);
        var employeelanguages = _context.EmployeeLanguages.ToList();
        _context.EmployeeLanguages.RemoveRange(employeelanguages);
        _context.Employees.Remove(employee);
        _context.SaveChanges();
        return Ok("Data deleted successfully!");
    }
}`}</CodeBlock>
      </Section>

      <Section title="Example API Endpoints" color="info">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <code>GET https://localhost:7070/api/employees</code> – Retrieves
            all employees
          </li>
          <li className="list-group-item">
            <code>GET https://localhost:7070/api/employees/{"{id}"}</code> –
            Retrieves an employee by ID
          </li>
          <li className="list-group-item">
            <code>POST https://localhost:7070/api/employees</code> – Adds a new
            employee
          </li>
          <li className="list-group-item">
            <code>PUT https://localhost:7070/api/employees</code> – Updates an
            existing employee
          </li>
          <li className="list-group-item">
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
      <div className={`card-header text-white bg-${color}`}>{title}</div>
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

export default Netmultiselectdropdown;
