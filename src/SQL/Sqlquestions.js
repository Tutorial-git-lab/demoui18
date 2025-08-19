import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Sqlquestions() {
  return (
    <div className="container py-5 bg-light">
      {/* Header */}
      <header className="border-bottom mb-4 pb-3">
        <h1 className="h4 fw-bold text-primary">
          50 Hot SQL Interview Questions with Examples
        </h1>
        <p className="text-muted small mt-1">
          All questions are in <strong>bold</strong> with answers and examples
          for better understanding.
        </p>
      </header>

      <section className="row g-4">
        <div className="col-12">
          <Question
            q="1. What is SQL?"
            a="SQL (Structured Query Language) is used to interact with relational databases for storing, updating, and retrieving data."
            example={`-- Retrieve all students\nSELECT * FROM Student;`}
          />
        </div>

        <div className="col-12">
          <Question
            q="2. Types of SQL commands?"
            a="SQL commands are categorized into DDL, DML, DCL, and TCL."
            example={`-- DDL: CREATE TABLE\nCREATE TABLE Student(StudentID INT PRIMARY KEY, StudentName NVARCHAR(100));\n-- DML: INSERT INTO\nINSERT INTO Student VALUES(1,'Anil');\n-- DCL: GRANT\nGRANT SELECT ON Student TO User1;\n-- TCL: COMMIT\nCOMMIT;`}
          />
        </div>

        {/* Add more <Question /> components here for all 50 Qs */}
      </section>
    </div>
  );
}

/* Reusable Question Component */
function Question({ q, a, example }) {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h6 className="fw-semibold text-dark">{q}</h6>
        <p className="mb-2">{a}</p>
        {example && (
          <pre className="bg-light p-2 rounded small text-dark overflow-auto">
            {example}
          </pre>
        )}
      </div>
    </div>
  );
}

export default Sqlquestions;
