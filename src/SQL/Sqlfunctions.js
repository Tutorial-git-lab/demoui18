import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Sqlfunctions() {
  return (
    <div className="container py-4 bg-light">
      {/* Header */}
      <header className="border-bottom pb-3 mb-4">
        <h1 className="h4 fw-bold text-primary">SQL Functions</h1>
        <p className="text-muted small mt-1">
          Examples of <strong>Scalar Functions</strong>,{" "}
          <strong>Table-Valued Functions</strong>, and{" "}
          <strong>Utility Functions</strong> for the given schema.
        </p>
      </header>

      {/* Sections */}
      <Section
        title="1. Scalar Function: Get Full Name of Student"
        color="text-success"
      >
        <CodeBlock>
          {`CREATE FUNCTION dbo.GetStudentFullName (@StudentId INT)
RETURNS NVARCHAR(200)
AS
BEGIN
    DECLARE @FullName NVARCHAR(200);
    SELECT @FullName = FirstName + ' ' + ISNULL(MiddleName,'') + ' ' + LastName
    FROM Student
    WHERE Id = @StudentId;
    RETURN LTRIM(RTRIM(@FullName));
END;

-- Usage
SELECT dbo.GetStudentFullName(1) AS FullName;`}
        </CodeBlock>
      </Section>

      <Section
        title="2. Scalar Function: Get Student Age from DOB"
        color="text-warning"
      >
        <CodeBlock>
          {`CREATE FUNCTION dbo.GetStudentAge (@DOB DATE)
RETURNS INT
AS
BEGIN
    RETURN DATEDIFF(YEAR, @DOB, GETDATE());
END;

-- Usage
SELECT dbo.GetStudentAge('2000-05-15') AS Age;`}
        </CodeBlock>
      </Section>

      <Section
        title="3. Scalar Function: Mask Email Address"
        color="text-danger"
      >
        <CodeBlock>
          {`CREATE FUNCTION dbo.MaskEmail (@Email NVARCHAR(150))
RETURNS NVARCHAR(150)
AS
BEGIN
    RETURN LEFT(@Email, 3) + '****' + SUBSTRING(@Email, CHARINDEX('@', @Email), LEN(@Email));
END;

-- Usage
SELECT dbo.MaskEmail('john.doe@example.com');`}
        </CodeBlock>
      </Section>

      {/* You can continue adding all other sections the same way... */}
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <div className="d-flex align-items-center mb-2">
        <strong className={`fw-semibold ${color}`}>{title}</strong>
      </div>
      {children}
    </section>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body p-3">
        <pre className="mb-0">
          <code>{children}</code>
        </pre>
      </div>
    </div>
  );
}

export default Sqlfunctions;
