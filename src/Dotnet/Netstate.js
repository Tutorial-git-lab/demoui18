import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netstate() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 fw-bold text-primary">State CRUD Operation</h1>
        <p className="text-muted small">
          Step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>State</strong> entity in .NET Core with SQL Server.
        </p>
      </header>

      {/* Step 1: SQL Table */}
      <Section title="SQL Table" color="text-primary">
        <CodeBlock>
          {`CREATE TABLE State 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL,
    CountryId INT NOT NULL
);`}
        </CodeBlock>
      </Section>

      {/* Step 2: Model */}
      <Section title="Model (State.cs)" color="text-success">
        <CodeBlock>
          {`public class State
{
    public int Id { get; set; }
    public string Name { get; set; }
    public int CountryId { get; set; }
}`}
        </CodeBlock>
      </Section>

      {/* Step 3: DbContext */}
      <Section title="DbContext (AppDbContext.cs)" color="text-warning">
        <CodeBlock>
          {`public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<State> States { get; set; }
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
            Run: <code>Add-Migration StateTable</code>
          </li>
          <li className="list-group-item small">
            Run: <code>Update-Database</code>
          </li>
        </ul>
      </Section>

      {/* Step 5: Controller */}
      <Section title="Controller (StatesController.cs)" color="text-danger">
        <CodeBlock>
          {`[Route("api/[controller]")]
[ApiController]
public class StatesController : ControllerBase
{
    private readonly AppDbContext _context;

    public StatesController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetStates()
    {
        return Ok(_context.States.ToList());
    }

    [HttpGet("{id}")]
    public IActionResult GetState(int id)
    {
        return Ok(_context.States.Find(id));
    }

    [HttpPut]
    public IActionResult UpdateState(State state)
    {
        _context.States.Update(state);
        _context.SaveChanges();
        return Ok("Data updated successfully!");
    }

    [HttpPost]
    public IActionResult AddState(State state)
    {
        _context.States.Add(state);
        _context.SaveChanges();
        return Ok("Data added successfully!");
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteStateById(int id)
    {
        var state = _context.States.Find(id);
        _context.States.Remove(state);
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
            <code>GET https://localhost:7070/api/states</code> – Retrieves all
            states
          </li>
          <li className="list-group-item small">
            <code>GET https://localhost:7070/api/states/{"{id}"}</code> –
            Retrieves a state by ID
          </li>
          <li className="list-group-item small">
            <code>POST https://localhost:7070/api/states</code> – Adds a new
            state
          </li>
          <li className="list-group-item small">
            <code>PUT https://localhost:7070/api/states</code> – Updates an
            existing state
          </li>
          <li className="list-group-item small">
            <code>DELETE https://localhost:7070/api/states/{"{id}"}</code> –
            Deletes a state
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

export default Netstate;
