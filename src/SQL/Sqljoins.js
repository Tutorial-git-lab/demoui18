import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Sqljoins() {
  return (
    <div className="container py-4 bg-light min-vh-100">
      {/* Header */}
      <header className="mb-4 pb-3 border-bottom text-center">
        <h1 className="text-primary fw-bold">SQL Joins</h1>
        <p className="text-muted small">
          Practice examples of <strong>INNER</strong>, <strong>LEFT</strong>,{" "}
          <strong>RIGHT</strong>, <strong>FULL OUTER</strong>,{" "}
          <strong>SELF</strong>, and <strong>CROSS</strong> joins on your
          schema.
        </p>
      </header>

      {/* Example Sections */}
      <div className="row g-4">
        <div className="col-md-6">
          <Section
            title="1. INNER JOIN: Students with Country"
            color="text-success"
          >
            <CodeBlock>
              {`SELECT S.FirstName, S.LastName, C.Name AS Country
FROM Student S
INNER JOIN Country C ON S.CountryId = C.Id;`}
            </CodeBlock>
          </Section>
        </div>

        <div className="col-md-6">
          <Section
            title="2. INNER JOIN: Employees with State"
            color="text-primary"
          >
            <CodeBlock>
              {`SELECT E.FirstName, E.LastName, ST.Name AS State
FROM Employee E
INNER JOIN State ST ON E.StateId = ST.Id;`}
            </CodeBlock>
          </Section>
        </div>

        <div className="col-md-6">
          <Section
            title="3. INNER JOIN: Students with District → State → Country"
            color="text-warning"
          >
            <CodeBlock>
              {`SELECT S.FirstName, S.LastName, D.Name AS District, ST.Name AS State, C.Name AS Country
FROM Student S
INNER JOIN District D ON S.DistrictId = D.Id
INNER JOIN State ST ON S.StateId = ST.Id
INNER JOIN Country C ON S.CountryId = C.Id;`}
            </CodeBlock>
          </Section>
        </div>

        <div className="col-md-6">
          <Section
            title="4. INNER JOIN: Employees and their Languages"
            color="text-purple"
          >
            <CodeBlock>
              {`SELECT E.FirstName, E.LastName, L.Name AS Language
FROM Employee E
INNER JOIN EmployeeLanguage EL ON E.Id = EL.EmployeeId
INNER JOIN Language L ON EL.LanguageId = L.Id;`}
            </CodeBlock>
          </Section>
        </div>

        <div className="col-md-6">
          <Section
            title="5. INNER JOIN: Users and their Roles"
            color="text-danger"
          >
            <CodeBlock>
              {`SELECT U.Name AS UserName, U.Email, R.Name AS RoleName
FROM [User] U
INNER JOIN UserRole UR ON U.Id = UR.UserId
INNER JOIN Role R ON UR.RoleId = R.Id;`}
            </CodeBlock>
          </Section>
        </div>

        <div className="col-md-6">
          <Section
            title="6. LEFT JOIN: Employees without State"
            color="text-info"
          >
            <CodeBlock>
              {`SELECT E.FirstName, E.LastName, ST.Name AS State
FROM Employee E
LEFT JOIN State ST ON E.StateId = ST.Id;`}
            </CodeBlock>
          </Section>
        </div>

        {/* Add remaining sections here in same way */}
      </div>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, color, children }) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-header bg-white fw-bold">
        <span className={color}>{title}</span>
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

export default Sqljoins;
