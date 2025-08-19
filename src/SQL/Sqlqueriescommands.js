import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Sqlqueriescommands() {
  return (
    <div className="container my-4">
      {/* Header */}
      <header className="mb-4 pb-3 border-bottom">
        <h1 className="text-primary fw-bold">SQL Queries & Commands</h1>
        <p className="text-muted small mt-2">
          SQL (Structured Query Language) is used to manage, manipulate, and
          query relational databases. SQL commands are categorized into{" "}
          <strong>DDL, DML, DCL, and TCL</strong>. Proper understanding of these
          commands is essential for database design, management, and querying.
        </p>
      </header>

      {/* Sections */}
      <Section title="Introduction to SQL Commands" color="text-success">
        <p>SQL commands can be grouped as follows:</p>
        <ul className="ms-4">
          <li>
            <strong>DDL (Data Definition Language):</strong> Define or modify
            database structure.
          </li>
          <li>
            <strong>DML (Data Manipulation Language):</strong> Manage data
            inside tables.
          </li>
          <li>
            <strong>DCL (Data Control Language):</strong> Control access and
            permissions.
          </li>
          <li>
            <strong>TCL (Transaction Control Language):</strong> Manage database
            transactions.
          </li>
        </ul>
      </Section>

      <Section title="DDL (Data Definition Language)" color="text-warning">
        <p>
          DDL commands are used to create, alter, and drop databases and tables.
        </p>
        <CodeBlock>
          {`CREATE TABLE Student (
    StudentID INT PRIMARY KEY,
    StudentName NVARCHAR(100),
    Email NVARCHAR(100)
);

ALTER TABLE Student ADD Age INT;

DROP TABLE Student;

CREATE DATABASE SchoolDB;

DROP DATABASE SchoolDB;`}
        </CodeBlock>
      </Section>

      <Section title="DML (Data Manipulation Language)" color="text-primary">
        <p>
          DML commands are used to insert, update, delete, and retrieve data
          from tables.
        </p>
        <CodeBlock>
          {`INSERT INTO Student (StudentID, StudentName, Email)
VALUES (1, 'Anil', 'anil@example.com');

UPDATE Student
SET Email = 'anilk@example.com'
WHERE StudentID = 1;

DELETE FROM Student
WHERE StudentID = 1;

SELECT * FROM Student;

SELECT StudentName, Email
FROM Student
WHERE StudentID = 1;`}
        </CodeBlock>
      </Section>

      <Section title="DCL (Data Control Language)" color="text-purple">
        <p>DCL commands control access to data in the database.</p>
        <CodeBlock>
          {`GRANT SELECT, INSERT ON Student TO User1;

REVOKE INSERT ON Student FROM User1;`}
        </CodeBlock>
      </Section>

      <Section title="TCL (Transaction Control Language)" color="text-danger">
        <p>TCL commands are used to manage transactions.</p>
        <CodeBlock>
          {`BEGIN TRANSACTION;

UPDATE Student SET Email='anil_new@example.com' WHERE StudentID=1;

COMMIT;

ROLLBACK;`}
        </CodeBlock>
      </Section>

      <Section title="Joins & Common Queries" color="text-info">
        <p>Joins are used to combine rows from multiple tables.</p>
        <CodeBlock>
          {`SELECT s.StudentName, d.DistrictName
FROM Student s
JOIN District d ON s.DistrictID = d.DistrictID;

SELECT s.StudentName, d.DistrictName
FROM Student s
LEFT JOIN District d ON s.DistrictID = d.DistrictID;

SELECT DistrictID, COUNT(*) AS TotalStudents
FROM Student
GROUP BY DistrictID;

SELECT * FROM Student
ORDER BY StudentName ASC;`}
        </CodeBlock>
      </Section>

      <Section title="Aggregate Functions" color="text-pink">
        <p>Aggregate functions perform calculations on multiple rows.</p>
        <CodeBlock>
          {`SELECT COUNT(*) AS TotalStudents FROM Student;

SELECT MAX(StudentID) AS MaxID FROM Student;

SELECT MIN(StudentID) AS MinID FROM Student;

SELECT AVG(StudentID) AS AverageID FROM Student;

SELECT SUM(StudentID) AS TotalID FROM Student;`}
        </CodeBlock>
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
    <pre className="bg-light border rounded p-3 overflow-auto small shadow-sm">
      <code>{children}</code>
    </pre>
  );
}

export default Sqlqueriescommands;
