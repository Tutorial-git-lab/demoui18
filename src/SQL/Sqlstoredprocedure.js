import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Sqlstoredprocedure() {
  return (
    <div className="container py-5 bg-light">
      {/* Header */}
      <header className="border-bottom mb-4 pb-3">
        <h1 className="h4 fw-bold text-primary">
          SQL Stored Procedures (CRUD)
        </h1>
        <p className="text-muted small mt-1">
          Step-by-step stored procedure examples for performing{" "}
          <strong>CRUD operations</strong> on entities like Skills,
          Qualification, Language, Country, State, District, Customer, Student,
          Employee, Role, User, etc.
        </p>
      </header>

      {/* Sections */}
      <Section title="Skills Stored Procedures" color="text-primary">
        <CodeBlock>
          {`-- Insert Skill
CREATE PROCEDURE sp_AddSkill
  @Name NVARCHAR(150)
AS
BEGIN
  INSERT INTO Skills (Name) VALUES (@Name);
END

-- Get All Skills
CREATE PROCEDURE sp_GetSkills
AS
BEGIN
  SELECT * FROM Skills;
END

-- Update Skill
CREATE PROCEDURE sp_UpdateSkill
  @Id INT,
  @Name NVARCHAR(150)
AS
BEGIN
  UPDATE Skills SET Name = @Name WHERE Id = @Id;
END

-- Delete Skill
CREATE PROCEDURE sp_DeleteSkill
  @Id INT
AS
BEGIN
  DELETE FROM Skills WHERE Id = @Id;
END`}
        </CodeBlock>
      </Section>

      <Section title="Qualification Stored Procedures" color="text-success">
        <CodeBlock>
          {`CREATE PROCEDURE sp_AddQualification
  @Name NVARCHAR(150)
AS
BEGIN
  INSERT INTO Qualification (Name) VALUES (@Name);
END

CREATE PROCEDURE sp_GetQualifications
AS
BEGIN
  SELECT * FROM Qualification;
END

CREATE PROCEDURE sp_UpdateQualification
  @Id INT,
  @Name NVARCHAR(150)
AS
BEGIN
  UPDATE Qualification SET Name = @Name WHERE Id = @Id;
END

CREATE PROCEDURE sp_DeleteQualification
  @Id INT
AS
BEGIN
  DELETE FROM Qualification WHERE Id = @Id;
END`}
        </CodeBlock>
      </Section>

      <Section title="Language Stored Procedures" color="text-warning">
        <CodeBlock>
          {`CREATE PROCEDURE sp_AddLanguage
  @Name NVARCHAR(150)
AS
BEGIN
  INSERT INTO Language (Name) VALUES (@Name);
END

CREATE PROCEDURE sp_GetLanguages
AS
BEGIN
  SELECT * FROM Language;
END

CREATE PROCEDURE sp_UpdateLanguage
  @Id INT,
  @Name NVARCHAR(150)
AS
BEGIN
  UPDATE Language SET Name = @Name WHERE Id = @Id;
END

CREATE PROCEDURE sp_DeleteLanguage
  @Id INT
AS
BEGIN
  DELETE FROM Language WHERE Id = @Id;
END`}
        </CodeBlock>
      </Section>

      <Section
        title="Country / State / District Stored Procedures"
        color="text-purple"
      >
        <CodeBlock>
          {`-- Country
CREATE PROCEDURE sp_AddCountry 
    @Name NVARCHAR(150)
AS 
BEGIN 
    INSERT INTO Country (Name) VALUES (@Name); 
END

CREATE PROCEDURE sp_GetCountries
AS 
BEGIN 
    SELECT * FROM Country; 
END

-- State
CREATE PROCEDURE sp_AddState 
    @Name NVARCHAR(150), 
    @CountryId INT
AS 
BEGIN 
    INSERT INTO State (Name, CountryId) VALUES (@Name, @CountryId); 
END

CREATE PROCEDURE sp_GetStatesByCountry 
    @CountryId INT
AS 
BEGIN 
    SELECT * FROM State WHERE CountryId = @CountryId; 
END

-- District
CREATE PROCEDURE sp_AddDistrict 
    @Name NVARCHAR(150), 
    @CountryId INT, 
    @StateId INT
AS 
BEGIN 
    INSERT INTO District (Name, CountryId, StateId) VALUES (@Name, @CountryId, @StateId); 
END

CREATE PROCEDURE sp_GetDistrictsByState 
    @StateId INT
AS 
BEGIN 
    SELECT * FROM District WHERE StateId = @StateId; 
END`}
        </CodeBlock>
      </Section>

      {/* Add other sections (Customer, Student/Employee, EmployeeLanguage, Role/User/UserRole) in the same style */}
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, color, children }) {
  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-header bg-white">
        <h6 className={`fw-bold mb-0 ${color}`}>{title}</h6>
      </div>
      <div className="card-body">{children}</div>
    </div>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border small text-dark overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Sqlstoredprocedure;
