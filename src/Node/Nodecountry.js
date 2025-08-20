import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Nodecountry() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="h4 fw-bold text-primary">Country CRUD Operation</h1>
        <p className="text-muted small">
          Implementing CRUD functionality for the <strong>Country</strong>{" "}
          entity in <strong>Node.js (Express) with MongoDB</strong>.
        </p>
      </header>

      {/* Step 1: MongoDB Schema */}
      <Section title="Schema (models/Country.js)" color="text-primary">
        <CodeBlock>
          {`const mongoose = require("mongoose");

const CountrySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Country", CountrySchema);`}
        </CodeBlock>
      </Section>

      {/* Step 2: Express Routes */}
      <Section
        title="Controller & Routes (routes/countryRoutes.js)"
        color="text-success"
      >
        <CodeBlock>
          {`const express = require("express");
const router = express.Router();
const Country = require("../models/Country");

// Get all countries
router.get("/", async (req, res) => {
  const countries = await Country.find();
  res.json(countries);
});

// Get country by ID
router.get("/:id", async (req, res) => {
  const country = await Country.findById(req.params.id);
  res.json(country);
});

// Add new country
router.post("/", async (req, res) => {
  const country = new Country({ name: req.body.name });
  await country.save();
  res.json({ message: "Country added successfully!" });
});

// Update country
router.put("/:id", async (req, res) => {
  await Country.findByIdAndUpdate(req.params.id, { name: req.body.name });
  res.json({ message: "Country updated successfully!" });
});

// Delete country
router.delete("/:id", async (req, res) => {
  await Country.findByIdAndDelete(req.params.id);
  res.json({ message: "Country deleted successfully!" });
});

module.exports = router;`}
        </CodeBlock>
      </Section>

      {/* Step 3: Server Setup */}
      <Section title="Server (server.js)" color="text-warning">
        <CodeBlock>
          {`const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/mydb", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Routes
const countryRoutes = require("./routes/countryRoutes");
app.use("/api/countries", countryRoutes);

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));`}
        </CodeBlock>
      </Section>

      {/* Step 4: Example API Endpoints */}
      <Section title="Example API Endpoints" color="text-info">
        <ul className="list-group small">
          <li className="list-group-item">
            <code>GET http://localhost:7070/api/countries</code> – Retrieves all
            countries
          </li>
          <li className="list-group-item">
            <code>GET http://localhost:7070/api/countries/{"{id}"}</code> –
            Retrieves a country by ID
          </li>
          <li className="list-group-item">
            <code>POST http://localhost:7070/api/countries</code> – Adds a new
            country
          </li>
          <li className="list-group-item">
            <code>PUT http://localhost:7070/api/countries/{"{id}"}</code> –
            Updates a country
          </li>
          <li className="list-group-item">
            <code>DELETE http://localhost:7070/api/countries/{"{id}"}</code> –
            Deletes a country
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
      <h6 className={`fw-bold mb-2 ${color}`}>{title}</h6>
      {children}
    </section>
  );
}

/* Reusable Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border border-secondary overflow-auto small">
      <code>{children}</code>
    </pre>
  );
}

export default Nodecountry;
