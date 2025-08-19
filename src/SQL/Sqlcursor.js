import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Sqlcursor() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="fw-bold text-primary">SQL Server Cursors</h1>
        <p className="text-muted small">
          Cursors allow you to iterate over a result set row by row, providing
          fine-grained control for row-based processing in SQL Server. While
          powerful, cursors can impact performance and should be used
          judiciously.
        </p>
      </header>

      {/* Cursor Basics */}
      <Section title="Cursor Basics" variant="success">
        <p>
          A cursor is a database object used to traverse a set of rows returned
          by a query. Unlike standard set-based SQL operations, cursors allow
          row-by-row processing. They are typically used when sequential row
          handling is required and cannot be achieved with a single query.
        </p>
      </Section>

      {/* Cursor Example - Student Table */}
      <Section
        title="Cursor Example: Iterating Over Student Table"
        variant="primary"
      >
        <p>
          This example demonstrates how to fetch each student name from the
          Student table one by one:
        </p>
        <CodeBlock>
          {`DECLARE @StudentName NVARCHAR(100);

-- Declare cursor
DECLARE StudentCursor CURSOR FOR
SELECT StudentName FROM Student;

-- Open cursor
OPEN StudentCursor;

-- Fetch first row
FETCH NEXT FROM StudentCursor INTO @StudentName;

-- Loop through all rows
WHILE @@FETCH_STATUS = 0
BEGIN
    PRINT 'Student Name: ' + @StudentName;

    -- Fetch next row
    FETCH NEXT FROM StudentCursor INTO @StudentName;
END;

-- Close cursor
CLOSE StudentCursor;

-- Deallocate cursor
DEALLOCATE StudentCursor;`}
        </CodeBlock>
      </Section>

      {/* Cursor Example - Employee Table */}
      <Section
        title="Cursor Example: Iterating Over Employee Table"
        variant="info"
      >
        <p>This example shows row-by-row processing of Employee names:</p>
        <CodeBlock>
          {`DECLARE @EmployeeName NVARCHAR(100);

DECLARE EmployeeCursor CURSOR FOR
SELECT EmployeeName FROM Employee;

OPEN EmployeeCursor;

FETCH NEXT FROM EmployeeCursor INTO @EmployeeName;

WHILE @@FETCH_STATUS = 0
BEGIN
    PRINT 'Employee Name: ' + @EmployeeName;

    FETCH NEXT FROM EmployeeCursor INTO @EmployeeName;
END;

CLOSE EmployeeCursor;
DEALLOCATE EmployeeCursor;`}
        </CodeBlock>
      </Section>

      {/* Tips & Best Practices */}
      <Section
        title="Tips & Best Practices for Using Cursors"
        variant="warning"
      >
        <ul className="small">
          <li>
            Use cursors sparingly; set-based SQL operations are generally faster
            and more efficient.
          </li>
          <li>
            Always <strong>CLOSE</strong> and <strong>DEALLOCATE</strong>{" "}
            cursors to release resources.
          </li>
          <li>
            Consider using <code>FAST_FORWARD</code> or{" "}
            <code>FOR READ_ONLY</code> cursors to improve performance.
          </li>
          <li>
            Use cursors only when row-by-row processing is unavoidable, such as
            complex business logic.
          </li>
          <li>
            Document cursor usage in production scripts to avoid unexpected
            performance issues.
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, variant, children }) {
  return (
    <div className={`card border-${variant} mb-4 shadow-sm`}>
      <div className={`card-header bg-${variant} text-white fw-bold`}>
        {title}
      </div>
      <div className="card-body">{children}</div>
    </div>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-dark text-light p-3 rounded small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Sqlcursor;
