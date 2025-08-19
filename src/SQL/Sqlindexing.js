import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Sqlindexing() {
  return (
    <div className="container my-5">
      {/* Header */}
      <header className="border-bottom pb-3 mb-4">
        <h1 className="fw-bold text-primary">SQL Server Indexing</h1>
        <p className="text-muted small mt-2">
          Indexes in SQL Server improve query performance by allowing faster
          data retrieval. They work like a book index, helping the database
          locate rows efficiently. Proper indexing can significantly enhance
          performance for large tables.
        </p>
      </header>

      {/* Sections */}
      <Section title="Introduction to Indexing" color="text-success">
        <p>
          Indexes speed up data retrieval from a table at the cost of additional
          storage and slower writes. Think of it as a book index: it points
          directly to the page where information is located instead of scanning
          the entire book.
        </p>
      </Section>

      <Section title="Types of Indexes" color="text-warning">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <strong>Clustered Index:</strong> Determines the physical order of
            data in a table. Each table can have only one clustered index.
          </li>
          <li className="list-group-item">
            <strong>Non-Clustered Index:</strong> A separate structure from the
            table that points to the physical rows. A table can have multiple
            non-clustered indexes.
          </li>
          <li className="list-group-item">
            <strong>Unique Index:</strong> Ensures the uniqueness of values in
            one or more columns.
          </li>
          <li className="list-group-item">
            <strong>Composite Index:</strong> An index on multiple columns to
            optimize multi-column searches.
          </li>
          <li className="list-group-item">
            <strong>Full-Text Index:</strong> Specialized index used for
            searching text-based data efficiently.
          </li>
        </ul>
      </Section>

      <Section title="Creating Indexes" color="text-info">
        <p>
          Indexes can be created on one or more columns. Clustered indexes
          affect physical row order; non-clustered indexes create a separate
          lookup structure.
        </p>
        <CodeBlock>
          {`-- Create Clustered Index
CREATE CLUSTERED INDEX IDX_StudentID
ON Student(Id);

-- Create Non-Clustered Index
CREATE NONCLUSTERED INDEX IDX_StudentName
ON Student(FirstName);

-- Create Unique Index
CREATE UNIQUE INDEX IDX_UniqueEmail
ON Student(Email);

-- Create Composite Index
CREATE NONCLUSTERED INDEX IDX_Student_District
ON Student(FirstName, DistrictId);`}
        </CodeBlock>
      </Section>

      <Section title="Dropping Indexes" color="text-secondary">
        <p>
          Indexes can be removed when they are no longer needed or if they
          impact write performance negatively.
        </p>
        <CodeBlock>
          {`-- Drop an index
DROP INDEX IDX_StudentName ON Student;`}
        </CodeBlock>
      </Section>

      <Section title="Index Usage" color="text-danger">
        <p>
          Use indexes to optimize queries that involve <strong>WHERE</strong>{" "}
          clauses, <strong>JOINs</strong>, <strong>ORDER BY</strong>, and{" "}
          <strong>GROUP BY</strong>. Avoid indexing columns that change
          frequently or are rarely queried.
        </p>
        <CodeBlock>
          {`-- Example: Query optimized by index
SELECT FirstName, Email
FROM Student
WHERE DistrictId = 1
ORDER BY FirstName;`}
        </CodeBlock>
      </Section>

      <Section title="Best Practices for Indexing" color="text-primary">
        <ul className="list-group list-group-numbered">
          <li className="list-group-item">
            Index columns that are frequently used in WHERE, JOIN, and ORDER BY
            clauses.
          </li>
          <li className="list-group-item">
            Limit the number of indexes to reduce write and update overhead.
          </li>
          <li className="list-group-item">
            Consider covering indexes that include all columns needed by a
            query.
          </li>
          <li className="list-group-item">
            Monitor index fragmentation regularly and rebuild or reorganize as
            necessary.
          </li>
          <li className="list-group-item">
            Use appropriate index type based on query patterns and table size.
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
      <h5 className={`${color} fw-bold mb-3`}>{title}</h5>
      {children}
    </section>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <div className="bg-light border rounded p-3 mb-3">
      <pre className="mb-0 text-dark small">
        <code>{children}</code>
      </pre>
    </div>
  );
}

export default Sqlindexing;
