import "bootstrap/dist/css/bootstrap.min.css";

function Nodecheckbox() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 text-success fw-bold">
          Checkbox Integration in Node.js + Express API
        </h1>
        <p className="text-muted small">
          Implementing CRUD functionality for the <strong>Employee</strong>{" "}
          entity in <strong>Node.js</strong> with MongoDB (Mongoose).
        </p>
      </header>

      {/* Sections */}
      <Section title="Employee Schema (employeeModel.js)" color="primary">
        <CodeBlock>
          {`const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  Name: { type: String, required: true },
  Email: { type: String },
  Mobile: { type: String },
  CountryId: { type: String, required: true },
  StateId: { type: String, required: true },
  DistrictId: { type: String, required: true },
  GenderId: { type: String, required: true },
  Languages: [{ type: mongoose.Schema.Types.ObjectId, ref: "Language" }]
});

module.exports = mongoose.model("Employee", employeeSchema);`}
        </CodeBlock>
      </Section>

      <Section title="Language Schema (languageModel.js)" color="primary">
        <CodeBlock>
          {`const mongoose = require("mongoose");

const languageSchema = new mongoose.Schema({
  Name: { type: String, required: true }
});

module.exports = mongoose.model("Language", languageSchema);`}
        </CodeBlock>
      </Section>

      <Section title="Controller (employeeController.js)" color="success">
        <CodeBlock>
          {`const Employee = require("../models/employeeModel");

// Get all employees
exports.getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().populate("Languages");
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get employee by ID
exports.getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).populate("Languages");
    res.json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add employee
exports.addEmployee = async (req, res) => {
  try {
    const employee = new Employee(req.body);
    await employee.save();
    res.json({ message: "Employee added successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update employee
exports.updateEmployee = async (req, res) => {
  try {
    await Employee.findByIdAndUpdate(req.body.Id, req.body);
    res.json({ message: "Employee updated successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete employee
exports.deleteEmployee = async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ message: "Employee deleted successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};`}
        </CodeBlock>
      </Section>

      <Section title="Routes (employeeRoutes.js)" color="danger">
        <CodeBlock>
          {`const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employeeController");

router.get("/", employeeController.getEmployees);
router.get("/:id", employeeController.getEmployeeById);
router.post("/", employeeController.addEmployee);
router.put("/", employeeController.updateEmployee);
router.delete("/:id", employeeController.deleteEmployee);

module.exports = router;`}
        </CodeBlock>
      </Section>

      <Section title="Database Connection (db.js)" color="purple">
        <CodeBlock>
          {`const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/EmployeeDB", {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("MongoDB connected successfully!");
  } catch (err) {
    console.error("MongoDB connection failed", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;`}
        </CodeBlock>
      </Section>

      <Section title="Server Setup (server.js)" color="info">
        <CodeBlock>
          {`const express = require("express");
const connectDB = require("./config/db");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();
app.use(express.json());

// Connect to DB
connectDB();

// API Routes
app.use("/api/employees", employeeRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(\`Server running on port \${PORT}\`));`}
        </CodeBlock>
      </Section>

      <Section title="Example API Endpoints" color="info">
        <ul className="list-group small">
          <li className="list-group-item">
            <code>GET http://localhost:7070/api/employees</code> – Retrieves all
            employees
          </li>
          <li className="list-group-item">
            <code>GET http://localhost:7070/api/employees/{"{id}"}</code> –
            Retrieves an employee by ID
          </li>
          <li className="list-group-item">
            <code>POST http://localhost:7070/api/employees</code> – Adds a new
            employee
          </li>
          <li className="list-group-item">
            <code>PUT http://localhost:7070/api/employees</code> – Updates an
            existing employee
          </li>
          <li className="list-group-item">
            <code>DELETE http://localhost:7070/api/employees/{"{id}"}</code> –
            Deletes an employee
          </li>
        </ul>
      </Section>
    </div>
  );
}

function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <div className={`alert alert-${color} py-2 mb-2 fw-bold`}>{title}</div>
      {children}
    </section>
  );
}

function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Nodecheckbox;
