import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netcountry() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 fw-bold text-primary">Country CRUD Operation</h1>
        <p className="text-muted small">
          A step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>Country</strong> entity in .NET Core with SQL Server.
        </p>
      </header>

      {/* Step 1: SQL Table */}
      <Section title="SQL Table" color="text-primary">
        <CodeBlock>
          {`CREATE TABLE Country 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL
);`}
        </CodeBlock>
      </Section>

      {/* Step 2: Model */}
      <Section title="Model (Country.cs)" color="text-success">
        <CodeBlock>
          {`public class Country
{
    public int Id { get; set; }
    public string Name { get; set; }
}`}
        </CodeBlock>
      </Section>

      {/* Step 3: DbContext */}
      <Section title="DbContext (AppDbContext.cs)" color="text-warning">
        <CodeBlock>
          {`public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<Country> Countries { get; set; }
}`}
        </CodeBlock>
      </Section>

      {/* Step 4: EF Migrations */}
      <Section title="Entity Framework Migrations" color="text-info">
        <ul className="list-group list-group-flush">
          <li className="list-group-item small">
            Open <b>Package Manager Console</b>
          </li>
          <li className="list-group-item small">
            Run: <code>Add-Migration CountryTable</code>
          </li>
          <li className="list-group-item small">
            Run: <code>Update-Database</code>
          </li>
        </ul>
      </Section>

      {/* Step 5: Controller */}
      <Section title="Controller (CountriesController.cs)" color="text-danger">
        <CodeBlock>
          {`[Route("api/[controller]")]
[ApiController]
public class CountriesController : ControllerBase
{
    private readonly AppDbContext _context;

    public CountriesController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetCountries()
    {
        return Ok(_context.Countries.ToList());
    }

    [HttpGet("{id}")]
    public IActionResult GetCountry(int id)
    {
        return Ok(_context.Countries.Find(id));
    }

    [HttpPut]
    public IActionResult UpdateCountry(Country country)
    {
        _context.Countries.Update(country);
        _context.SaveChanges();
        return Ok("Data updated successfully!");
    }

    [HttpPost]
    public IActionResult AddCountry(Country country)
    {
        _context.Countries.Add(country);
        _context.SaveChanges();
        return Ok("Data added successfully!");
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteCountryById(int id)
    {
        var country = _context.Countries.Find(id);
        _context.Countries.Remove(country);
        _context.SaveChanges();
        return Ok("Data deleted successfully!");
    }
}`}
        </CodeBlock>
      </Section>

      {/* Step 6: API Endpoints */}
      <Section title="Example API Endpoints" color="text-secondary">
        <ul className="list-group list-group-flush">
          <li className="list-group-item small">
            <code>GET https://localhost:7070/api/countries</code> – Retrieves
            all countries
          </li>
          <li className="list-group-item small">
            <code>GET https://localhost:7070/api/countries/{"{id}"}</code> –
            Retrieves a country by ID
          </li>
          <li className="list-group-item small">
            <code>POST https://localhost:7070/api/countries</code> – Adds a new
            country
          </li>
          <li className="list-group-item small">
            <code>PUT https://localhost:7070/api/countries</code> – Updates an
            existing country
          </li>
          <li className="list-group-item small">
            <code>DELETE https://localhost:7070/api/countries/{"{id}"}</code> –
            Deletes a country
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
    <pre className="bg-light p-3 rounded border">
      <code>{children}</code>
    </pre>
  );
}

export default Netcountry;
