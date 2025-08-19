import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netonionarchitecture() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="h4 fw-bold text-primary">
          Onion Architecture in .NET Core API
        </h1>
        <p className="text-muted small">
          Complete CRUD example for <strong>Student</strong> entity using Onion
          Architecture.
        </p>
      </header>

      {/* Sections */}
      <Section title="Step 1: Folder Structure" color="warning">
        <CodeBlock>{`Domain/
├─ Entities/
│   └─ Student.cs
├─ Enums/
│   └─ Gender.cs
└─ ValueObjects/
    └─ Address.cs

Application/
├─ Interfaces/
│   └─ IStudentRepository.cs
├─ DTOs/
│   └─ StudentDTO.cs
├─ Services/
│   └─ StudentService.cs

Infrastructure/
├─ Data/
│   └─ AppDbContext.cs
├─ Repositories/
│   └─ StudentRepository.cs

API/
├─ Controllers/
│   └─ StudentsController.cs
└─ Program.cs`}</CodeBlock>
      </Section>

      <Section title="Step 2: Domain Layer" color="success">
        <CodeBlock>{`public class Student
{
    public int Id { get; set; }
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public Gender Gender { get; set; }
    public Address Address { get; set; }
}

public enum Gender
{
    Male,
    Female,
    Other
}

public class Address
{
    public string Street { get; set; }
    public string City { get; set; }
    public string State { get; set; }
    public string ZipCode { get; set; }
}`}</CodeBlock>
      </Section>

      <Section title="Step 3: Application Layer" color="purple">
        <p className="text-muted">Interface and service for CRUD operations.</p>
        <CodeBlock>{`public interface IStudentRepository
{
    IEnumerable<Student> GetAll();
    Student GetById(int id);
    void Add(Student student);
    void Update(Student student);
    void Delete(int id);
}

public class StudentDTO
{
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public Gender Gender { get; set; }
    public Address Address { get; set; }
}

public class StudentService
{
    private readonly IStudentRepository _repository;
    public StudentService(IStudentRepository repository) => _repository = repository;

    public IEnumerable<StudentDTO> GetAllStudents() =>
        _repository.GetAll().Select(s => new StudentDTO {
            FirstName = s.FirstName,
            LastName = s.LastName,
            Gender = s.Gender,
            Address = s.Address
        });

    public StudentDTO GetStudentById(int id)
    {
        var s = _repository.GetById(id);
        return s == null ? null : new StudentDTO {
            FirstName = s.FirstName,
            LastName = s.LastName,
            Gender = s.Gender,
            Address = s.Address
        };
    }

    public void AddStudent(StudentDTO dto)
    {
        var student = new Student {
            FirstName = dto.FirstName,
            LastName = dto.LastName,
            Gender = dto.Gender,
            Address = dto.Address
        };
        _repository.Add(student);
    }

    public void UpdateStudent(int id, StudentDTO dto)
    {
        var student = _repository.GetById(id);
        if(student == null) return;

        student.FirstName = dto.FirstName;
        student.LastName = dto.LastName;
        student.Gender = dto.Gender;
        student.Address = dto.Address;

        _repository.Update(student);
    }

    public void DeleteStudent(int id) => _repository.Delete(id);
}`}</CodeBlock>
      </Section>

      <Section title="Step 4: Infrastructure Layer" color="info">
        <CodeBlock>{`public class AppDbContext : DbContext
{
    public DbSet<Student> Students { get; set; }
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}
}

public class StudentRepository : IStudentRepository
{
    private readonly AppDbContext _context;
    public StudentRepository(AppDbContext context) => _context = context;

    public IEnumerable<Student> GetAll() => _context.Students.ToList();
    public Student GetById(int id) => _context.Students.FirstOrDefault(s => s.Id == id);

    public void Add(Student student)
    {
        _context.Students.Add(student);
        _context.SaveChanges();
    }

    public void Update(Student student)
    {
        _context.Students.Update(student);
        _context.SaveChanges();
    }

    public void Delete(int id)
    {
        var student = _context.Students.FirstOrDefault(s => s.Id == id);
        if(student != null)
        {
            _context.Students.Remove(student);
            _context.SaveChanges();
        }
    }
}`}</CodeBlock>
      </Section>

      <Section title="Step 5: API Layer" color="danger">
        <CodeBlock>{`[ApiController]
[Route("api/[controller]")]
public class StudentsController : ControllerBase
{
    private readonly StudentService _service;
    public StudentsController(StudentService service) => _service = service;

    [HttpGet]
    public IActionResult Get() => Ok(_service.GetAllStudents());

    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        var student = _service.GetStudentById(id);
        if(student == null) return NotFound();
        return Ok(student);
    }

    [HttpPost]
    public IActionResult Add([FromBody] StudentDTO dto)
    {
        _service.AddStudent(dto);
        return Ok();
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, [FromBody] StudentDTO dto)
    {
        _service.UpdateStudent(id, dto);
        return Ok();
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        _service.DeleteStudent(id);
        return Ok();
    }
}

// API/Program.cs
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddScoped<IStudentRepository, StudentRepository>();
builder.Services.AddScoped<StudentService>();
builder.Services.AddControllers();
var app = builder.Build();
app.MapControllers();
app.Run();`}</CodeBlock>
      </Section>

      <Section title="Step 6: Summary" color="success">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Full CRUD example using Onion Architecture.
          </li>
          <li className="list-group-item">
            Domain layer contains entities and value objects.
          </li>
          <li className="list-group-item">
            Application layer defines interfaces and services for business
            logic.
          </li>
          <li className="list-group-item">
            Infrastructure layer implements repositories and handles DB
            operations.
          </li>
          <li className="list-group-item">
            API layer exposes endpoints and uses services via Dependency
            Injection.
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

export default Netonionarchitecture;
