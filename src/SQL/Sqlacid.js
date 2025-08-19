import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Sqlacid() {
  return (
    <div className="container py-5">
      {/* Header */}
      <header className="border-bottom pb-3 mb-4">
        <h1 className="fw-bold text-primary">SQL ACID Properties</h1>
        <p className="text-muted small mt-2">
          ACID properties are the foundation of reliable database transactions.
          They ensure that database operations are processed in a safe,
          consistent, and predictable way.
          <br />
          ACID stands for{" "}
          <strong>Atomicity, Consistency, Isolation, and Durability</strong>.
        </p>
      </header>

      {/* Atomicity */}
      <Section title="Atomicity" color="text-success">
        <p>
          Ensures a transaction is treated as a single, indivisible unit of
          work. Either all steps succeed, or none are applied.
        </p>
        <p>
          Example: Transferring money between accounts – both debit and credit
          must succeed together; if one fails, rollback occurs.
        </p>
        <CodeBlock>
          {`-- Atomicity Example
BEGIN TRANSACTION;
UPDATE Account SET Balance = Balance - 100 WHERE AccountID = 1;
UPDATE Account SET Balance = Balance + 100 WHERE AccountID = 2;
-- If any update fails, rollback the entire transaction
ROLLBACK; -- or COMMIT if both succeed`}
        </CodeBlock>
      </Section>

      {/* Consistency */}
      <Section title="Consistency" color="text-warning">
        <p>
          Guarantees that a transaction moves the database from one valid state
          to another. Rules, constraints, and relationships are preserved.
        </p>
        <p>
          Example: Foreign key constraints ensure references and uniqueness are
          maintained.
        </p>
        <CodeBlock>
          {`-- Consistency Example
INSERT INTO Orders(OrderID, CustomerID) VALUES (101, 5);
-- If CustomerID 5 does not exist, the transaction fails due to FK constraint`}
        </CodeBlock>
      </Section>

      {/* Isolation */}
      <Section title="Isolation" color="text-info">
        <p>
          Ensures concurrent transactions do not interfere with each other.
          Isolation levels define how changes are visible (Read Committed,
          Serializable, etc.).
        </p>
        <CodeBlock>
          {`-- Isolation Example: Preventing dirty reads
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;

BEGIN TRANSACTION;
-- Perform updates or reads
COMMIT;`}
        </CodeBlock>
      </Section>

      {/* Durability */}
      <Section title="Durability" color="text-purple">
        <p>
          Ensures once a transaction is committed, its changes are permanent.
          Even after crashes, committed data remains safe.
        </p>
        <CodeBlock>
          {`-- Durability Example
BEGIN TRANSACTION;
UPDATE Account SET Balance = Balance + 500 WHERE AccountID = 2;
COMMIT;
-- Even if the server crashes, the update remains safe`}
        </CodeBlock>
      </Section>

      {/* Importance */}
      <Section title="Importance of ACID" color="text-danger">
        <p>
          ACID properties are critical for systems where accuracy, reliability,
          and predictability are essential.
        </p>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">Prevents data corruption</li>
          <li className="list-group-item">Maintains rules & constraints</li>
          <li className="list-group-item">
            Supports safe concurrent operations
          </li>
          <li className="list-group-item">
            Essential for banking, e-commerce, reservations, etc.
          </li>
          <li className="list-group-item">
            Ensures committed changes survive failures
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, color, children }) {
  return (
    <section className="mb-5">
      <h4 className={`fw-bold mb-3 ${color}`}>{title}</h4>
      {children}
    </section>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border border-secondary small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Sqlacid;
