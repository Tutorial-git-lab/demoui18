import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netprojectsetup() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="display-5 fw-bold text-primary border-bottom pb-2">
          .NET Core API Project Setup
        </h1>
      </header>

      {/* Prerequisites */}
      <Section title="Prerequisites" color="info">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">.NET 8 SDK installed</li>
          <li className="list-group-item">Visual Studio 2022 Community</li>
          <li className="list-group-item">SQL Server / PostgreSQL</li>
          <li className="list-group-item">
            Postman / Swagger for testing APIs
          </li>
        </ul>
      </Section>

      {/* Steps to Create Project */}
      <Section title="Steps to Create a .NET Core API Project" color="success">
        <ol className="list-group list-group-numbered">
          <li className="list-group-item">
            Open <b>Visual Studio 2022</b>
          </li>
          <li className="list-group-item">
            Click <b>Create a New Project</b>
          </li>
          <li className="list-group-item">
            Search <b>ASP.NET Core Web API</b> and select it
          </li>
          <li className="list-group-item">
            Click <b>Next</b>
          </li>
          <li className="list-group-item">Enter Project Name</li>
          <li className="list-group-item">
            Click <b>Next</b>
          </li>
          <li className="list-group-item">
            Click <b>Create</b>
          </li>
        </ol>
      </Section>

      {/* File and Folder Structure */}
      <Section title="File and Folder Structure" color="warning">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <b>Controllers:</b> API Endpoints (e.g., UsersController.cs)
          </li>
          <li className="list-group-item">
            <b>Models:</b> DTOs for Request/Response Models
          </li>
          <li className="list-group-item">
            <b>Data:</b> DbContext and database classes
          </li>
          <li className="list-group-item">
            <b>appsettings.json:</b> Connection Strings, JWT Config, Logging
          </li>
          <li className="list-group-item">
            <b>Program.cs:</b> Application Startup, Dependency Injection,
            Middlewares
          </li>
        </ul>
      </Section>

      {/* Install Nuget Packages */}
      <Section title="Install Nuget Packages" color="primary">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">Microsoft.EntityFrameworkCore</li>
          <li className="list-group-item">
            Microsoft.EntityFrameworkCore.SqlServer
          </li>
          <li className="list-group-item">
            Microsoft.EntityFrameworkCore.Tools
          </li>
          <li className="list-group-item">
            Microsoft.EntityFrameworkCore.Design
          </li>
        </ul>
      </Section>

      {/* Program.cs */}
      <Section title="Program.cs" color="danger">
        <CodeBlock>
          {`using Microsoft.EntityFrameworkCore;
using YourNamespace.Data;

var builder = WebApplication.CreateBuilder(args);

// Add services
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configure DbContext
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"))
);

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Middlewares
app.UseHttpsRedirection();
app.UseAuthorization();

app.MapControllers();
app.Run();`}
        </CodeBlock>
      </Section>

      {/* appsettings.json */}
      <Section title="appsettings.json" color="secondary">
        <CodeBlock>
          {`{
  "ConnectionStrings": {
    "DefaultConnection": "Server=ANIL;Database=DEMODB;Trusted_Connection=True;TrustServerCertificate=True;"
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}`}
        </CodeBlock>
      </Section>

      {/* Testing API */}
      <Section title="Testing API" color="info">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Swagger UI: <code>https://localhost:7070/swagger/index.html</code>
          </li>
          <li className="list-group-item">Postman: Test API endpoints</li>
          <li className="list-group-item">
            Verify CRUD operations with sample data
          </li>
        </ul>
      </Section>

      {/* CORS Policy */}
      <Section title="Apply CORS Policy" color="warning">
        <CodeBlock>
          {`// CORS Service
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// CORS Middleware
app.UseCors("AllowAll");`}
        </CodeBlock>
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

export default Netprojectsetup;
