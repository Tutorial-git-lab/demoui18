import "bootstrap/dist/css/bootstrap.min.css";

function Nodelanguages() {
  return (
    <div className="container my-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h2 className="fw-bold text-primary">Language CRUD Operation</h2>
        <p className="text-muted small">
          A step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>Language</strong> entity in <strong>Node.js</strong> with{" "}
          <strong>MongoDB</strong>.
        </p>
      </header>

      {/* Step 1 */}
      <Section title="Install Dependencies" color="primary">
        <CodeBlock>
          {`npm init -y
npm install express mongoose cors nodemon`}
        </CodeBlock>
      </Section>

      {/* Step 2 */}
      <Section title="Model (language.model.js)" color="success">
        <CodeBlock>
          {`const mongoose = require("mongoose");

const languageSchema = new mongoose.Schema({
  name: { type: String, required: true }
});

module.exports = mongoose.model("Language", languageSchema);`}
        </CodeBlock>
      </Section>

      {/* Step 3 */}
      <Section title="Routes (language.routes.js)" color="warning">
        <CodeBlock>
          {`const express = require("express");
const router = express.Router();
const Language = require("./language.model");

// GET all languages
router.get("/", async (req, res) => {
  const languages = await Language.find();
  res.json(languages);
});

// GET by ID
router.get("/:id", async (req, res) => {
  const language = await Language.findById(req.params.id);
  res.json(language);
});

// POST create
router.post("/", async (req, res) => {
  const language = new Language(req.body);
  await language.save();
  res.json({ message: "Language added successfully!" });
});

// PUT update
router.put("/:id", async (req, res) => {
  await Language.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Language updated successfully!" });
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Language.findByIdAndDelete(req.params.id);
  res.json({ message: "Language deleted successfully!" });
});

module.exports = router;`}
        </CodeBlock>
      </Section>

      {/* Step 4 */}
      <Section title="Server (server.js)" color="danger">
        <CodeBlock>
          {`const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const languageRoutes = require("./language.routes");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/languageDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Routes
app.use("/api/languages", languageRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));`}
        </CodeBlock>
      </Section>

      {/* Step 5 */}
      <Section title="Example API Endpoints" color="info">
        <ul className="list-group small">
          <li className="list-group-item">
            <code>GET http://localhost:7070/api/languages</code> – Retrieves all
            languages
          </li>
          <li className="list-group-item">
            <code>GET http://localhost:7070/api/languages/{"{id}"}</code> –
            Retrieves a language by ID
          </li>
          <li className="list-group-item">
            <code>POST http://localhost:7070/api/languages</code> – Adds a new
            language
          </li>
          <li className="list-group-item">
            <code>PUT http://localhost:7070/api/languages/{"{id}"}</code> –
            Updates an existing language
          </li>
          <li className="list-group-item">
            <code>DELETE http://localhost:7070/api/languages/{"{id}"}</code> –
            Deletes a language
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Section Component */
function Section({ title, color, children }) {
  return (
    <div className="mb-4">
      <div className={`alert alert-${color} fw-bold py-2 mb-2`}>{title}</div>
      {children}
    </div>
  );
}

/* Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border">
      <code>{children}</code>
    </pre>
  );
}

export default Nodelanguages;
