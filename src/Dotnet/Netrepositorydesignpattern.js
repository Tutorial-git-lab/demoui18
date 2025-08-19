import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Netrepositorydesignpattern() {
  return (
    <div className="container py-4">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-primary">Repository Design Pattern in .NET Core</h1>
        <p className="text-muted">
          Full example using Repository Pattern in .NET Core with generic and
          specific repositories.
        </p>
      </div>

      <div className="accordion" id="repoAccordion">
        {/* Step 1: Folder Structure */}
        <AccordionItem
          id="folderStructure"
          title="Step 1: Project Folder Structure"
          code={`/YourProject
├── Core
│   ├── Entities/Employee.cs
│   └── Interfaces/IRepository.cs, IEmployeeRepository.cs
├── Infrastructure
│   ├── Data/ApplicationDbContext.cs
│   └── Repositories/Repository.cs, EmployeeRepository.cs
├── Application (Optional)
│   └── EmployeeService.cs
├── API
│   └── Controllers/EmployeeController.cs
└── Program.cs`}
        />

        {/* Step 2: Core Layer */}
        <AccordionItem
          id="coreLayer"
          title="Step 2: Core Layer"
          content={
            <div>
              <h5>Entity</h5>
              <CodeBlock>{`public class Employee
{
    public int Id { get; set; }
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public string Email { get; set; }
}`}</CodeBlock>

              <h5>Generic Repository Interface</h5>
              <CodeBlock>{`public interface IRepository<T> where T : class
{
    Task<IEnumerable<T>> GetAllAsync();
    Task<T> GetByIdAsync(int id);
    Task AddAsync(T entity);
    void Update(T entity);
    void Delete(T entity);
    Task SaveAsync();
}`}</CodeBlock>

              <h5>Specific Repository Interface</h5>
              <CodeBlock>{`public interface IEmployeeRepository : IRepository<Employee>
{
    Task<Employee> GetByEmailAsync(string email);
}`}</CodeBlock>
            </div>
          }
        />

        {/* Step 3: Infrastructure Layer */}
        <AccordionItem
          id="infrastructureLayer"
          title="Step 3: Infrastructure Layer"
          content={
            <div>
              <h5>DbContext</h5>
              <CodeBlock>{`public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options) { }

    public DbSet<Employee> Employees { get; set; }
}`}</CodeBlock>

              <h5>Generic Repository</h5>
              <CodeBlock>{`public class Repository<T> : IRepository<T> where T : class
{
    private readonly ApplicationDbContext _context;
    private readonly DbSet<T> _dbSet;

    public Repository(ApplicationDbContext context)
    {
        _context = context;
        _dbSet = context.Set<T>();
    }

    public async Task<IEnumerable<T>> GetAllAsync() => await _dbSet.ToListAsync();
    public async Task<T> GetByIdAsync(int id) => await _dbSet.FindAsync(id);
    public async Task AddAsync(T entity) => await _dbSet.AddAsync(entity);
    public void Update(T entity) => _dbSet.Update(entity);
    public void Delete(T entity) => _dbSet.Remove(entity);
    public async Task SaveAsync() => await _context.SaveChangesAsync();
}`}</CodeBlock>

              <h5>Specific Repository</h5>
              <CodeBlock>{`public class EmployeeRepository : Repository<Employee>, IEmployeeRepository
{
    private readonly ApplicationDbContext _context;

    public EmployeeRepository(ApplicationDbContext context) : base(context)
    {
        _context = context;
    }

    public async Task<Employee> GetByEmailAsync(string email)
    {
        return await _context.Employees.FirstOrDefaultAsync(e => e.Email == email);
    }
}`}</CodeBlock>
            </div>
          }
        />

        {/* Step 4: Summary */}
        <AccordionItem
          id="summary"
          title="Step 4: Summary"
          content={
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                Generic Repository (Repository&lt;T&gt;) handles standard CRUD
                operations.
              </li>
              <li className="list-group-item">
                Specific repositories provide custom queries like
                GetByEmailAsync.
              </li>
              <li className="list-group-item">
                Core layer contains entities and interfaces only.
              </li>
              <li className="list-group-item">
                Infrastructure implements DbContext and repositories.
              </li>
              <li className="list-group-item">
                API layer depends only on interfaces, following dependency
                inversion.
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
        data-bs-parent="#repoAccordion"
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

/* Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border overflow-auto">
      <code>{children}</code>
    </pre>
  );
}
