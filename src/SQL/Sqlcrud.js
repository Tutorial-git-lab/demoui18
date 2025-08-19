import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Sqlcrud() {
  return (
    <div className="container py-5 bg-light">
      {/* Header */}
      <header className="mb-5 border-bottom pb-3">
        <h1 className="text-primary fw-bold">SQL CRUD Operations</h1>
        <p className="text-muted small">
          Step-by-step guide for creating <strong>tables</strong> and performing{" "}
          <strong>CRUD operations</strong> on multiple entities like Skills,
          Qualification, Language, Country, State, District, Customer, Student,
          Employee, Role, User, etc.
        </p>
      </header>

      {/* Steps */}
      <Section title="Skills Table" color="text-primary">
        <CodeBlock>
          {`CREATE TABLE Skills 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(150) NOT NULL
);`}
        </CodeBlock>
        <CodeBlock>
          {`-- CRUD Examples
INSERT INTO Skills (Name) VALUES ('C#'), ('Java'), ('Python');
SELECT * FROM Skills;
UPDATE Skills SET Name = 'JavaScript' WHERE Id = 2;
DELETE FROM Skills WHERE Id = 3;`}
        </CodeBlock>
      </Section>

      <Section title="Qualification Table" color="text-success">
        <CodeBlock>
          {`CREATE TABLE Qualification 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(150) NOT NULL
);`}
        </CodeBlock>
        <CodeBlock>
          {`-- CRUD Examples
INSERT INTO Qualification (Name) VALUES ('B.Tech'), ('MBA');
SELECT * FROM Qualification;
UPDATE Qualification SET Name = 'MCA' WHERE Id = 1;
DELETE FROM Qualification WHERE Id = 2;`}
        </CodeBlock>
      </Section>

      <Section title="Language Table" color="text-warning">
        <CodeBlock>
          {`CREATE TABLE Language 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(150) NOT NULL
);`}
        </CodeBlock>
        <CodeBlock>
          {`-- CRUD Examples
INSERT INTO Language (Name) VALUES ('English'), ('Hindi'), ('French');
SELECT * FROM Language;
UPDATE Language SET Name = 'German' WHERE Id = 3;
DELETE FROM Language WHERE Id = 2;`}
        </CodeBlock>
      </Section>

      <Section title="Country, State, District Tables" color="text-purple">
        <CodeBlock>
          {`CREATE TABLE Country 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(150) NOT NULL
);

CREATE TABLE State 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(150) NOT NULL,
    CountryId INT FOREIGN KEY REFERENCES Country(Id)
);

CREATE TABLE District 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(150) NOT NULL,
    CountryId INT FOREIGN KEY REFERENCES Country(Id),
    StateId INT FOREIGN KEY REFERENCES State(Id)
);`}
        </CodeBlock>
        <CodeBlock>
          {`-- CRUD Examples
INSERT INTO Country (Name) VALUES ('India'), ('USA');
INSERT INTO State (Name, CountryId) VALUES ('Karnataka', 1), ('California', 2);
INSERT INTO District (Name, CountryId, StateId) VALUES ('Bangalore', 1, 1);
SELECT * FROM Country;
SELECT * FROM State WHERE CountryId = 1;
SELECT * FROM District WHERE StateId = 1;
UPDATE Country SET Name = 'Bharat' WHERE Id = 1;
DELETE FROM District WHERE Id = 1;`}
        </CodeBlock>
      </Section>

      <Section title="Customer Table" color="text-danger">
        <CodeBlock>
          {`CREATE TABLE Customer 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(150),
    Email NVARCHAR(150),
    Mobile NVARCHAR(20),
    Image NVARCHAR(250)
);`}
        </CodeBlock>
        <CodeBlock>
          {`-- CRUD Examples
INSERT INTO Customer (Name, Email, Mobile, Image) VALUES ('John Doe','john@example.com','1234567890','john.png');
SELECT * FROM Customer;
UPDATE Customer SET Mobile = '9876543210' WHERE Id = 1;
DELETE FROM Customer WHERE Id = 1;`}
        </CodeBlock>
      </Section>

      <Section title="Student & Employee Tables" color="text-info">
        <CodeBlock>
          {`CREATE TABLE Student 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    FirstName NVARCHAR(100),
    MiddleName NVARCHAR(100),
    LastName NVARCHAR(100),
    Address NVARCHAR(250),
    Email NVARCHAR(150),
    Mobile NVARCHAR(20),
    CountryId INT,
    StateId INT,
    DistrictId INT,
    GenderId INT
);

CREATE TABLE Employee 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    FirstName NVARCHAR(100),
    MiddleName NVARCHAR(100),
    LastName NVARCHAR(100),
    Address NVARCHAR(250),
    Email NVARCHAR(150),
    Mobile NVARCHAR(20),
    CountryId INT,
    StateId INT,
    DistrictId INT,
    GenderId INT
);`}
        </CodeBlock>
        <CodeBlock>
          {`-- CRUD Examples
INSERT INTO Student (FirstName, LastName, Email, Mobile, CountryId, StateId, DistrictId, GenderId) 
VALUES ('Alice','Johnson','alice@example.com','5551112222',1,1,1,1);
SELECT * FROM Student;
UPDATE Student SET Address = 'New Address' WHERE Id = 1;
DELETE FROM Student WHERE Id = 1;`}
        </CodeBlock>
      </Section>

      <Section title="EmployeeLanguage Table" color="text-primary">
        <CodeBlock>
          {`CREATE TABLE EmployeeLanguage 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    EmployeeId INT FOREIGN KEY REFERENCES Employee(Id),
    LanguageId INT FOREIGN KEY REFERENCES Language(Id)
);`}
        </CodeBlock>
        <CodeBlock>
          {`-- CRUD Examples
INSERT INTO EmployeeLanguage (EmployeeId, LanguageId) VALUES (1,1);
SELECT * FROM EmployeeLanguage;
UPDATE EmployeeLanguage SET LanguageId = 2 WHERE Id = 1;
DELETE FROM EmployeeLanguage WHERE Id = 1;`}
        </CodeBlock>
      </Section>

      <Section title="Role, User, UserRole Tables" color="text-success">
        <CodeBlock>
          {`CREATE TABLE Role 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(150) NOT NULL
);

CREATE TABLE [User] 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(150),
    Email NVARCHAR(150),
    Password NVARCHAR(150)
);

CREATE TABLE UserRole 
(
    Id INT PRIMARY KEY IDENTITY(1,1),
    UserId INT FOREIGN KEY REFERENCES [User](Id),
    RoleId INT FOREIGN KEY REFERENCES Role(Id)
);`}
        </CodeBlock>
        <CodeBlock>
          {`-- CRUD Examples
INSERT INTO Role (Name) VALUES ('Admin'), ('User');
INSERT INTO [User] (Name, Email, Password) VALUES ('Anil','anil@example.com','12345');
INSERT INTO UserRole (UserId, RoleId) VALUES (1,1);

SELECT * FROM Role;
SELECT * FROM [User];
SELECT * FROM UserRole;

UPDATE [User] SET Password = 'securepass' WHERE Id = 1;
DELETE FROM Role WHERE Id = 2;`}
        </CodeBlock>
      </Section>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, color, children }) {
  return (
    <div className="mb-5">
      <h4 className={`${color} fw-bold mb-3`}>{title}</h4>
      <div className="card shadow-sm border-0 mb-3">
        <div className="card-body">{children}</div>
      </div>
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

export default Sqlcrud;
