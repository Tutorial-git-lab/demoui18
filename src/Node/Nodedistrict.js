import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Nodedistrict() {
  return (
    <div className="container my-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="h4 text-primary fw-bold">District CRUD Operation</h1>
        <p className="text-muted small">
          Implementing CRUD functionality for the <strong>District</strong>{" "}
          entity in <strong>Node.js</strong> with <strong>MongoDB</strong>.
        </p>
      </header>

      {/* Step 1: MongoDB Schema */}
      <Section title="Schema (models/District.js)" color="text-primary">
        <CodeBlock>
          {`const mongoose = require("mongoose");

const DistrictSchema = new mongoose.Schema({
  name: { type: String, required: true },
  countryId: { type: mongoose.Schema.Types.ObjectId, ref: "Country", required: true },
  stateId: { type: mongoose.Schema.Types.ObjectId, ref: "State", required: true }
});

module.exports = mongoose.model("District", DistrictSchema);`}
        </CodeBlock>
      </Section>

      {/* Step 2: Express Router */}
      <Section title="Routes (routes/districtRoutes.js)" color="text-success">
        <CodeBlock>
          {`const express = require("express");
const router = express.Router();
const District = require("../models/District");

// Get all
router.get("/", async (req, res) => {
  const districts = await District.find();
  res.json(districts);
});

// Get by Id
router.get("/:id", async (req, res) => {
  const district = await District.findById(req.params.id);
  res.json(district);
});

// Create
router.post("/", async (req, res) => {
  const district = new District(req.body);
  await district.save();
  res.json({ message: "District added successfully!" });
});

// Update
router.put("/:id", async (req, res) => {
  await District.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "District updated successfully!" });
});

// Delete
router.delete("/:id", async (req, res) => {
  await District.findByIdAndDelete(req.params.id);
  res.json({ message: "District deleted successfully!" });
});

module.exports = router;`}
        </CodeBlock>
      </Section>

      {/* Step 3: Server Setup */}
      <Section title="Server (server.js)" color="text-warning">
        <CodeBlock>
          {`const express = require("express");
const mongoose = require("mongoose");
const districtRoutes = require("./routes/districtRoutes");

const app = express();
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/mydb", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/api/districts", districtRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));`}
        </CodeBlock>
      </Section>

      {/* Step 4: Example API Endpoints */}
      <Section title="Example API Endpoints" color="text-info">
        <ul className="list-group small">
          <li className="list-group-item">
            <code>GET http://localhost:7070/api/districts</code> – Retrieves all
            districts
          </li>
          <li className="list-group-item">
            <code>GET http://localhost:7070/api/districts/{"{id}"}</code> –
            Retrieves a district by ID
          </li>
          <li className="list-group-item">
            <code>POST http://localhost:7070/api/districts</code> – Adds a new
            district
          </li>
          <li className="list-group-item">
            <code>PUT http://localhost:7070/api/districts/{"{id}"}</code> –
            Updates an existing district
          </li>
          <li className="list-group-item">
            <code>DELETE http://localhost:7070/api/districts/{"{id}"}</code> –
            Deletes a district
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Reusable Section Component */
function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <h5 className={`fw-bold mb-2 ${color}`}>{title}</h5>
      {children}
    </section>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border overflow-auto small">
      <code>{children}</code>
    </pre>
  );
}

export default Nodedistrict;
