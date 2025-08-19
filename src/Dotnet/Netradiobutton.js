import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Netradiobutton() {
  return (
    <div className="container py-4">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-primary">
          Radio Button Integration in .NET Core API
        </h1>
        <p className="text-muted">
          Step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>Student</strong> entity in .NET Core with SQL Server.
        </p>
      </div>

      <div className="accordion" id="radioAccordion">
        {/* Step 1: SQL Table */}
        <AccordionItem
          id="sqlTable"
          title="Step 1: SQL Table"
          code={`CREATE TABLE Student 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL,
    Email NVARCHAR(150),
    Mobile NVARCHAR(20),
    CountryId INT NOT NULL,
    StateId INT NOT NULL,
    DistrictId INT NOT NULL,
    GenderId INT NOT NULL
);`}
        />

        {/* Step 2: Model */}
        <AccordionItem
          id="model"
          title="Step 2: Model (Student.cs)"
          code={`public class Student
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
        />

        {/* Step 3: DbContext */}
        <AccordionItem
          id="dbcontext"
          title="Step 3: DbContext (AppDbContext.cs)"
          code={`public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<Student> Students { get; set; }
}`}
        />

        {/* Step 4: EF Migrations */}
        <AccordionItem
          id="efMigrations"
          title="Step 4: Entity Framework Migrations"
          content={
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                Open <b>Package Manager Console</b>
              </li>
              <li className="list-group-item">
                Run:{" "}
                <code className="bg-light px-1 rounded">
                  Add-Migration StudentTable
                </code>
              </li>
              <li className="list-group-item">
                Run:{" "}
                <code className="bg-light px-1 rounded">Update-Database</code>
              </li>
            </ul>
          }
        />

        {/* Step 5: Controller */}
        <AccordionItem
          id="controller"
          title="Step 5: Controller (StudentsController.cs)"
          code={`[Route("api/[controller]")]
[ApiController]
public class StudentsController : ControllerBase
{
    private readonly AppDbContext _context;
    public StudentsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetStudents()
    {
        return Ok(_context.Students.ToList());
    }

    [HttpPost]
    public IActionResult AddStudent([FromBody] Student student)
    {
        _context.Students.Add(student);
        _context.SaveChanges();
        return Ok("Student added successfully!");
    }

    [HttpPut]
    public IActionResult UpdateStudent([FromBody] Student student)
    {
        _context.Students.Update(student);
        _context.SaveChanges();
        return Ok("Student updated successfully!");
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteStudent(int id)
    {
        var student = _context.Students.Find(id);
        _context.Students.Remove(student);
        _context.SaveChanges();
        return Ok("Student deleted successfully!");
    }
}`}
        />

        {/* Step 6: API Endpoints */}
        <AccordionItem
          id="apiEndpoints"
          title="Step 6: Example API Endpoints"
          content={
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <code className="bg-light px-1 rounded">
                  GET https://localhost:7070/api/students
                </code>{" "}
                – Retrieves all students
              </li>
              <li className="list-group-item">
                <code className="bg-light px-1 rounded">
                  GET https://localhost:7070/api/students/{"{id}"}
                </code>{" "}
                – Retrieves a student by ID
              </li>
              <li className="list-group-item">
                <code className="bg-light px-1 rounded">
                  POST https://localhost:7070/api/students
                </code>{" "}
                – Adds a new student
              </li>
              <li className="list-group-item">
                <code className="bg-light px-1 rounded">
                  PUT https://localhost:7070/api/students
                </code>{" "}
                – Updates an existing student
              </li>
              <li className="list-group-item">
                <code className="bg-light px-1 rounded">
                  DELETE https://localhost:7070/api/students/{"{id}"}
                </code>{" "}
                – Deletes a student
              </li>
            </ul>
          }
        />
      </div>
    </div>
  );
}

/* Reusable Accordion Item Component */
function AccordionItem({ id, title, code, content }) {
  return (
    <div className="accordion-item mb-2">
      <h2 className="accordion-header" id={`heading-${id}`}>
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse-${id}`}
          aria-expanded="false"
          aria-controls={`collapse-${id}`}
        >
          {title}
        </button>
      </h2>
      <div
        id={`collapse-${id}`}
        className="accordion-collapse collapse"
        aria-labelledby={`heading-${id}`}
        data-bs-parent="#radioAccordion"
      >
        <div className="accordion-body">
          {code ? (
            <pre className="bg-light p-3 rounded border overflow-auto">
              <code>{code}</code>
            </pre>
          ) : (
            content
          )}
        </div>
      </div>
    </div>
  );
}
