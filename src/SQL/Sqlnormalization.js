import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Sqlnormalization() {
  return (
    <div className="container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">SQL Normalization</h1>
        <p className="text-muted small">
          Normalization is the process of organizing data in a database to
          reduce redundancy, avoid anomalies, and improve data integrity. It
          involves dividing a database into multiple related tables and defining
          relationships using primary and foreign keys.
        </p>
      </div>

      {/* Introduction */}
      <Section title="Introduction to Normalization" variant="success">
        <p>
          The main goal of normalization is to structure a database efficiently.
          By eliminating redundant data and ensuring that each piece of
          information is stored in one place, normalization makes the database
          easier to maintain and query.
        </p>
      </Section>

      {/* Benefits */}
      <Section title="Benefits of Normalization" variant="warning">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Reduces data redundancy and avoids duplicate data storage.
          </li>
          <li className="list-group-item">
            Improves data integrity and consistency across the database.
          </li>
          <li className="list-group-item">
            Optimizes storage utilization by eliminating unnecessary repetition.
          </li>
          <li className="list-group-item">
            Makes maintenance, updates, and schema changes easier.
          </li>
          <li className="list-group-item">
            Facilitates accurate reporting and querying.
          </li>
        </ul>
      </Section>

      {/* Normal Forms */}
      <Section title="Normal Forms" variant="info">
        <ul className="list-group list-group-numbered">
          <li className="list-group-item">
            <strong>1st Normal Form (1NF):</strong> Atomic values; no repeating
            groups.
          </li>
          <li className="list-group-item">
            <strong>2nd Normal Form (2NF):</strong> Must satisfy 1NF + all
            non-key columns depend on the primary key.
          </li>
          <li className="list-group-item">
            <strong>3rd Normal Form (3NF):</strong> Must satisfy 2NF + no
            transitive dependencies.
          </li>
          <li className="list-group-item">
            <strong>BCNF:</strong> Stricter version of 3NF for certain
            anomalies.
          </li>
          <li className="list-group-item">
            <strong>4th Normal Form (4NF):</strong> Eliminates multi-valued
            dependencies.
          </li>
          <li className="list-group-item">
            <strong>5th Normal Form (5NF):</strong> Removes redundancy from
            complex joins.
          </li>
        </ul>
      </Section>

      {/* Example */}
      <Section title="Example of Normalization" variant="secondary">
        <p>
          <strong>Unnormalized Table:</strong>
        </p>
        <CodeBlock>
          {`StudentID | StudentName | Course1  | Course2
1         | Anil        | Math     | English
2         | Rahul       | Science  | Math`}
        </CodeBlock>

        <p className="mt-3">
          <strong>Normalized Tables (1NF and 2NF):</strong>
        </p>
        <CodeBlock>
          {`-- Students Table
StudentID | StudentName
1         | Anil
2         | Rahul

-- StudentCourses Table
StudentID | CourseName
1         | Math
1         | English
2         | Science
2         | Math`}
        </CodeBlock>

        <p className="mt-2">
          In this example, data is split into two tables to remove repeating
          columns (Course1, Course2) and store each course in a separate row.
        </p>
      </Section>

      {/* Best Practices */}
      <Section title="Best Practices for Normalization" variant="danger">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Normalize up to 3NF for most applications.
          </li>
          <li className="list-group-item">
            Denormalize selectively for performance optimization.
          </li>
          <li className="list-group-item">
            Define proper primary keys for all tables.
          </li>
          <li className="list-group-item">
            Use foreign keys to maintain relationships.
          </li>
          <li className="list-group-item">
            Document table relationships and constraints clearly.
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
    <pre className="bg-dark text-white p-3 rounded mb-3 overflow-auto small">
      <code>{children}</code>
    </pre>
  );
}

export default Sqlnormalization;
