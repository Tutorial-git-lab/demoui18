import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Sqlprofiler() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="text-primary fw-bold">SQL Server Profiler</h1>
        <p className="text-muted small mt-1">
          SQL Server Profiler is a tool for monitoring, analyzing, and capturing
          SQL Server events in real-time. It is essential for performance
          tuning, debugging, and auditing database operations.
        </p>
      </header>

      {/* Introduction */}
      <Section title="Introduction to SQL Profiler" color="text-success">
        <p>
          SQL Server Profiler allows you to capture detailed information about
          SQL statements, stored procedures, and batch executions. This
          information helps identify slow queries, understand workload patterns,
          and troubleshoot database issues.
        </p>
      </Section>

      {/* Key Uses */}
      <Section title="Key Uses of SQL Profiler" color="text-warning">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Monitor and capture SQL queries and transactions being executed in
            real-time.
          </li>
          <li className="list-group-item">
            Identify slow-running queries and performance bottlenecks.
          </li>
          <li className="list-group-item">
            Audit database activity and track changes.
          </li>
          <li className="list-group-item">
            Debug stored procedures, triggers, and batch executions.
          </li>
          <li className="list-group-item">
            Analyze application interactions with SQL Server for optimization.
          </li>
        </ul>
      </Section>

      {/* Steps */}
      <Section title="Steps to Use SQL Profiler" color="text-info">
        <ol className="list-group list-group-numbered">
          <li className="list-group-item">
            Open SQL Server Management Studio (SSMS).
          </li>
          <li className="list-group-item">
            Navigate to <strong>Tools &gt; SQL Server Profiler</strong>.
          </li>
          <li className="list-group-item">
            Connect to the desired SQL Server instance.
          </li>
          <li className="list-group-item">
            Create a new trace and select events to capture (e.g.,{" "}
            <strong>SQL:BatchCompleted</strong>, <strong>RPC:Completed</strong>
            ).
          </li>
          <li className="list-group-item">
            Start the trace to capture live events, monitoring Duration, CPU,
            Reads, and Writes.
          </li>
          <li className="list-group-item">
            Analyze captured events to identify performance issues or errors.
          </li>
          <li className="list-group-item">
            Stop the trace when finished and optionally save the trace results
            for future analysis.
          </li>
        </ol>
      </Section>

      {/* Example */}
      <Section title="Example of Captured Data" color="text-secondary">
        <p>
          Profiler captures various metrics for each event such as Event Class,
          Text Data, Duration, CPU, Reads, and Writes:
        </p>
        <CodeBlock>
          {`EventClass          TextData                                      Duration   CPU   Reads   Writes
SQL:BatchCompleted  SELECT * FROM Student                         120        10    500     20
RPC:Completed       EXEC sp_GetEmployees                          300        25    1200    50
SQL:BatchCompleted  INSERT INTO Employee(EmployeeName, Email)     250        15    800     10`}
        </CodeBlock>
      </Section>

      {/* Tips */}
      <Section title="Tips & Best Practices" color="text-danger">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Filter events to capture only relevant queries to minimize overhead.
          </li>
          <li className="list-group-item">
            Avoid running Profiler continuously on production servers for long
            periods.
          </li>
          <li className="list-group-item">
            Use server-side traces for production environments to reduce
            performance impact.
          </li>
          <li className="list-group-item">
            Analyze captured data to optimize queries, indexes, and stored
            procedures.
          </li>
          <li className="list-group-item">
            Regularly review slow-running queries and tune indexes accordingly.
          </li>
          <li className="list-group-item">
            Document common patterns and frequent bottlenecks to improve future
            performance tuning.
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <h5 className={`${color} fw-bold mb-3`}>{title}</h5>
      {children}
    </section>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <div className="bg-light border rounded p-3 mb-3 shadow-sm">
      <pre className="mb-0 small">
        <code>{children}</code>
      </pre>
    </div>
  );
}

export default Sqlprofiler;
