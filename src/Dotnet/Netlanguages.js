import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netlanguages() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 fw-bold text-primary">Language CRUD Operation</h1>
        <p className="text-muted small">
          A step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>Language</strong> entity in .NET Core with SQL Server.
        </p>
      </header>

      {/* Step 1: SQL Table */}
      <Section title="SQL Table" color="text-primary">
        <CodeBlock>
          {`CREATE TABLE Language 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(50) NOT NULL
);`}
        </CodeBlock>
      </Section>

      {/* Step 2: Model */}
      <Section title="Model (Language.cs)" color="text-success">
        <CodeBlock>
          {`public class Language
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
    public DbSet<Language> Languages { get; set; }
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
            Run: <code>Add-Migration LanguageTable</code>
          </li>
          <li className="list-group-item small">
            Run: <code>Update-Database</code>
          </li>
        </ul>
      </Section>

      {/* Step 5: Controller */}
      <Section title="Controller (LanguagesController.cs)" color="text-danger">
        <CodeBlock>
          {`[Route("api/[controller]")]
[ApiController]
public class LanguagesController : ControllerBase
{
    private readonly AppDbContext _context;

    public LanguagesController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetLanguages()
    {
        return Ok(_context.Languages.ToList());
    }

    [HttpGet("{id}")]
    public IActionResult GetLanguage(int id)
    {
        return Ok(_context.Languages.Find(id));
    }

    [HttpPut]
    public IActionResult UpdateLanguage(Language language)
    {
        _context.Languages.Update(language);
        _context.SaveChanges();
        return Ok("Data updated successfully!");
    }

    [HttpPost]
    public IActionResult AddLanguage(Language language)
    {
        _context.Languages.Add(language);
        _context.SaveChanges();
        return Ok("Data added successfully!");
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteLanguageById(int id)
    {
        var language = _context.Languages.Find(id);
        _context.Languages.Remove(language);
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
            <code>GET https://localhost:7070/api/Languages</code> – Retrieves
            all languages
          </li>
          <li className="list-group-item small">
            <code>GET https://localhost:7070/api/Languages/{"{id}"}</code> –
            Retrieves a language by ID
          </li>
          <li className="list-group-item small">
            <code>POST https://localhost:7070/api/Languages</code> – Adds a new
            language
          </li>
          <li className="list-group-item small">
            <code>PUT https://localhost:7070/api/Languages</code> – Updates an
            existing language
          </li>
          <li className="list-group-item small">
            <code>DELETE https://localhost:7070/api/Languages/{"{id}"}</code> –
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

export default Netlanguages;
