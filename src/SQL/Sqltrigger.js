import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Sqltrigger() {
  return (
    <div className="container py-5">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="fw-bold text-primary">SQL Server Triggers</h1>
        <p className="text-muted small mt-2">
          Triggers are special stored procedures that automatically execute in
          response to certain events on a table or view. They are used for
          auditing, enforcing business rules, and automating tasks in SQL
          Server.
        </p>
      </header>

      {/* Sections */}
      <Section title="Introduction to SQL Triggers" color="text-success">
        <p>
          A trigger is a stored procedure that automatically executes when
          specific events occur, such as <strong>INSERT</strong>,{" "}
          <strong>UPDATE</strong>, or <strong>DELETE</strong> on a table or
          view. Triggers help enforce data integrity and business rules without
          manual intervention.
        </p>
      </Section>

      <Section title="Types of Triggers" color="text-warning">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <strong>AFTER Trigger:</strong> Executes after the triggering SQL
            event (INSERT, UPDATE, DELETE).
          </li>
          <li className="list-group-item">
            <strong>INSTEAD OF Trigger:</strong> Executes instead of the
            triggering SQL event, often used for views or custom validation.
          </li>
          <li className="list-group-item">
            <strong>DDL Trigger:</strong> Executes in response to DDL events
            like CREATE, ALTER, or DROP.
          </li>
          <li className="list-group-item">
            <strong>LOGON Trigger:</strong> Executes in response to login events
            to enforce security or auditing.
          </li>
        </ul>
      </Section>

      <Section title="Example: AFTER INSERT Trigger" color="text-primary">
        <p>
          AFTER triggers execute after the data modification, useful for
          auditing and logging:
        </p>
        <CodeBlock>
          {`-- Create AFTER INSERT Trigger
CREATE TRIGGER trg_AfterInsertStudent
ON Student
AFTER INSERT
AS
BEGIN
    PRINT 'A new student has been inserted';
    -- Insert into audit table
    INSERT INTO StudentAudit(StudentID, Action, ActionDate)
    SELECT StudentID, 'INSERT', GETDATE() FROM inserted;
END;`}
        </CodeBlock>
      </Section>

      <Section title="Example: INSTEAD OF UPDATE Trigger" color="text-purple">
        <p>
          INSTEAD OF triggers override the standard action, allowing custom
          logic:
        </p>
        <CodeBlock>
          {`-- Create INSTEAD OF UPDATE Trigger
CREATE TRIGGER trg_InsteadOfUpdateStudent
ON Student
INSTEAD OF UPDATE
AS
BEGIN
    PRINT 'Instead of updating directly, custom logic is applied';
    -- Example: Prevent updating Email, update only StudentName
    UPDATE Student
    SET StudentName = i.StudentName
    FROM Student s
    JOIN inserted i ON s.StudentID = i.StudentID;
END;`}
        </CodeBlock>
      </Section>

      <Section title="Trigger Table References" color="text-danger">
        <p>
          Triggers provide access to special tables for referencing data before
          and after modifications:
        </p>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <strong>inserted:</strong> Contains new rows for INSERT and updated
            values for UPDATE.
          </li>
          <li className="list-group-item">
            <strong>deleted:</strong> Contains old rows for DELETE and old
            values for UPDATE.
          </li>
        </ul>
      </Section>

      <Section title="Best Practices for Triggers" color="text-info">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Use triggers only when necessary to avoid performance overhead.
          </li>
          <li className="list-group-item">
            Keep trigger logic simple and well-tested to prevent unintended data
            changes.
          </li>
          <li className="list-group-item">
            Avoid recursive triggers unless carefully controlled to prevent
            infinite loops.
          </li>
          <li className="list-group-item">
            Use AFTER triggers for auditing, logging, and enforcing integrity
            rules.
          </li>
          <li className="list-group-item">
            Use INSTEAD OF triggers for validation, custom updates, or managing
            views.
          </li>
          <li className="list-group-item">
            Document triggers and their purpose to maintain database clarity.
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
      <h5 className={`fw-bold ${color} mb-3`}>{title}</h5>
      {children}
    </section>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border shadow-sm overflow-auto small">
      <code>{children}</code>
    </pre>
  );
}

export default Sqltrigger;
