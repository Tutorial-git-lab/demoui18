import "bootstrap/dist/css/bootstrap.min.css";

function Noderadiobutton() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="border-bottom mb-4 pb-3">
        <h1 className="h4 fw-bold text-success">
          Radio Button Integration in Node.js API
        </h1>
        <p className="text-muted small">
          Step-by-step guide to implementing <strong>Radio Button</strong> for{" "}
          <strong>Gender</strong> field in a <strong>Student</strong> entity
          using <strong>Node.js + Express + MongoDB</strong>.
        </p>
      </header>

      {/* Step 1 */}
      <Section title="MongoDB Schema (student.model.js)" color="text-primary">
        <CodeBlock>
          {`const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  mobile: { type: String },
  gender: { type: String, enum: ["Male", "Female"], required: true }, // Radio Button Field
});

module.exports = mongoose.model("Student", studentSchema);`}
        </CodeBlock>
      </Section>

      {/* Step 2 */}
      <Section title="Express Routes (student.routes.js)" color="text-success">
        <CodeBlock>
          {`const express = require("express");
const router = express.Router();
const Student = require("../models/student.model");

// GET all students
router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// POST add student
router.post("/", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json({ message: "Student added successfully!" });
});

// PUT update student
router.put("/:id", async (req, res) => {
  await Student.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Student updated successfully!" });
});

// DELETE student
router.delete("/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Student deleted successfully!" });
});

module.exports = router;`}
        </CodeBlock>
      </Section>

      {/* Step 3 */}
      <Section title="Example API Endpoints" color="text-info">
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            <code>GET http://localhost:5000/api/students</code> – Retrieves all
            students
          </li>
          <li className="list-group-item">
            <code>POST http://localhost:5000/api/students</code> – Adds a new
            student with radio button field
          </li>
          <li className="list-group-item">
            <code>PUT http://localhost:5000/api/students/{"{id}"}</code> –
            Updates gender or other fields
          </li>
          <li className="list-group-item">
            <code>DELETE http://localhost:5000/api/students/{"{id}"}</code> –
            Deletes a student
          </li>
        </ul>
      </Section>

      {/* Step 4 */}
      <Section title="React Frontend Radio Button Example" color="text-warning">
        <CodeBlock>
          {`function StudentForm() {
  const [gender, setGender] = React.useState("Male");

  return (
    <form className="p-3 border rounded bg-light">
      <div className="form-check form-check-inline">
        <input
          type="radio"
          className="form-check-input"
          name="gender"
          value="Male"
          checked={gender === "Male"}
          onChange={(e) => setGender(e.target.value)}
        />
        <label className="form-check-label">Male</label>
      </div>
      <div className="form-check form-check-inline">
        <input
          type="radio"
          className="form-check-input"
          name="gender"
          value="Female"
          checked={gender === "Female"}
          onChange={(e) => setGender(e.target.value)}
        />
        <label className="form-check-label">Female</label>
      </div>
    </form>
  );
}`}
        </CodeBlock>
      </Section>
    </div>
  );
}

/* Section Component */
function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <h6 className={`fw-bold mb-2 ${color}`}>{title}</h6>
      {children}
    </section>
  );
}

/* Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-dark text-light p-3 rounded shadow-sm small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Noderadiobutton;
