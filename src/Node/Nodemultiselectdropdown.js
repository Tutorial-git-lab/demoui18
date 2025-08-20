import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Nodemultiselectdropdown() {
  return (
    <div className="container py-5">
      {/* Header */}
      <header className="mb-4 text-center">
        <h1 className="text-primary fw-bold">
          Multiselect Dropdown Integration
        </h1>
        <p className="text-muted small">
          Implementing CRUD functionality for the <strong>Employee</strong>{" "}
          entity in <strong>Node.js + Express + MongoDB (Mongoose)</strong>.
        </p>
      </header>

      {/* Step 1 */}
      <Section title="Step 1: Install Dependencies" variant="primary">
        <CodeBlock>{`npm install express mongoose cors body-parser`}</CodeBlock>
      </Section>

      {/* Step 2 */}
      <Section title="Step 2: Model (Employee.js)" variant="success">
        <CodeBlock>{`const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: String,
  mobile: String,
  countryId: mongoose.Schema.Types.ObjectId,
  stateId: mongoose.Schema.Types.ObjectId,
  districtId: mongoose.Schema.Types.ObjectId,
  genderId: mongoose.Schema.Types.ObjectId,
  languages: [{ type: mongoose.Schema.Types.ObjectId, ref: "Language" }]
});

module.exports = mongoose.model("Employee", EmployeeSchema);`}</CodeBlock>
      </Section>

      {/* Step 3 */}
      <Section title="Step 3: Model (Language.js)" variant="success">
        <CodeBlock>{`const mongoose = require("mongoose");

const LanguageSchema = new mongoose.Schema({
  name: { type: String, required: true }
});

module.exports = mongoose.model("Language", LanguageSchema);`}</CodeBlock>
      </Section>

      {/* Step 4 */}
      <Section title="Step 4: Controller (employeeRoutes.js)" variant="danger">
        <CodeBlock>{`const express = require("express");
const Employee = require("../models/Employee");
const router = express.Router();

// GET all employees
router.get("/", async (req, res) => {
  const employees = await Employee.find().populate("languages");
  res.json(employees);
});

// GET employee by ID
router.get("/:id", async (req, res) => {
  const employee = await Employee.findById(req.params.id).populate("languages");
  res.json(employee);
});

// POST add employee
router.post("/", async (req, res) => {
  const employee = new Employee(req.body);
  await employee.save();
  res.json(employee);
});

// PUT update employee
router.put("/:id", async (req, res) => {
  const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(employee);
});

// DELETE employee
router.delete("/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted successfully" });
});

module.exports = router;`}</CodeBlock>
      </Section>

      {/* Step 5 */}
      <Section title="Step 5: Server (server.js)" variant="warning">
        <CodeBlock>{`const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const employeeRoutes = require("./routes/employeeRoutes");

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://localhost:27017/companydb");

app.use("/api/employees", employeeRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));`}</CodeBlock>
      </Section>

      {/* Step 6 */}
      <Section title="Step 6: Example API Endpoints" variant="info">
        <ul className="list-group">
          <li className="list-group-item">
            <code>GET http://localhost:5000/api/employees</code> – Retrieves all
            employees
          </li>
          <li className="list-group-item">
            <code>GET http://localhost:5000/api/employees/{"{id}"}</code> –
            Retrieves an employee by ID
          </li>
          <li className="list-group-item">
            <code>POST http://localhost:5000/api/employees</code> – Adds a new
            employee
          </li>
          <li className="list-group-item">
            <code>PUT http://localhost:5000/api/employees/{"{id}"}</code> –
            Updates an existing employee
          </li>
          <li className="list-group-item">
            <code>DELETE http://localhost:5000/api/employees/{"{id}"}</code> –
            Deletes an employee
          </li>
        </ul>
      </Section>
    </div>
  );
}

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

function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border text-dark small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Nodemultiselectdropdown;
