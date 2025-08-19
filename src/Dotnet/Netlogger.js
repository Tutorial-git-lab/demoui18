import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Netlogger() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 fw-bold text-primary">Logging in .NET Core API</h1>
        <p className="text-muted small">
          Guide to implement logging in .NET Core API using built-in ILogger,
          different log levels, and external providers.
        </p>
      </header>

      {/* Overview */}
      <Section title="Overview" color="text-info">
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            Use built-in <b>ILogger</b> interface for logging in .NET Core.
          </li>
          <li className="list-group-item">
            Supports multiple log levels: Trace, Debug, Information, Warning,
            Error, Critical.
          </li>
          <li className="list-group-item">
            Logs can be written to console, files, or external providers (e.g.,
            Seq, ELK, Azure App Insights).
          </li>
        </ul>
      </Section>

      {/* Configure Logging */}
      <Section title="Configure Logging in Program.cs" color="text-success">
        <CodeBlock>
          {`var builder = WebApplication.CreateBuilder(args);

// Add default logging providers (Console, Debug, EventSource)
builder.Logging.ClearProviders();
builder.Logging.AddConsole();
builder.Logging.AddDebug();

// Optional: Set minimum log level
builder.Logging.SetMinimumLevel(LogLevel.Information);

var app = builder.Build();
app.MapControllers();
app.Run();`}
        </CodeBlock>
      </Section>

      {/* Inject ILogger */}
      <Section title="Inject ILogger into Controller" color="text-warning">
        <CodeBlock>
          {`using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;

[ApiController]
[Route("api/[controller]")]
public class StudentsController : ControllerBase
{
    private readonly ILogger<StudentsController> _logger;

    public StudentsController(ILogger<StudentsController> logger)
    {
        _logger = logger;
    }

    [HttpGet]
    public IActionResult Get()
    {
        _logger.LogInformation("Fetching all students");
        try
        {
            // Your code to fetch students
            _logger.LogDebug("Successfully fetched students");
            return Ok(new List<string> { "Student1", "Student2" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching students");
            return StatusCode(500, "Internal server error");
        }
    }
}`}
        </CodeBlock>
      </Section>

      {/* Logging Levels */}
      <Section title="Logging Levels" color="text-danger">
        <CodeBlock>
          {`_logger.LogTrace("Trace level message");
_logger.LogDebug("Debug level message");
_logger.LogInformation("Information level message");
_logger.LogWarning("Warning level message");
_logger.LogError("Error level message");
_logger.LogCritical("Critical level message");`}
        </CodeBlock>
      </Section>

      {/* External Providers */}
      <Section
        title="External Logging Providers (Optional)"
        color="text-primary"
      >
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            <b>File Logging</b> using <code>Serilog</code> or <code>NLog</code>
          </li>
          <li className="list-group-item">
            <b>Centralized Logging</b> using <code>Seq</code> or{" "}
            <code>ELK Stack</code>
          </li>
          <li className="list-group-item">
            <b>Cloud Logging</b> using <code>Azure Application Insights</code>
          </li>
        </ul>
      </Section>

      {/* Summary */}
      <Section title="Summary" color="text-secondary">
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            ILogger provides a flexible and built-in way to log events in .NET
            Core.
          </li>
          <li className="list-group-item">
            Different log levels help distinguish between informational
            messages, warnings, and errors.
          </li>
          <li className="list-group-item">
            Supports both console logging for development and external logging
            providers for production monitoring.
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

export default Netlogger;
