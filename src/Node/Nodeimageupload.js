import "bootstrap/dist/css/bootstrap.min.css";

function Nodeimageupload() {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 text-center">
        <h1 className="text-success fw-bold">
          Image Upload in Node.js + MongoDB API
        </h1>
        <p className="text-muted small">
          Step-by-step guide to implementing CRUD functionality for the{" "}
          <strong>Customer</strong> entity using <code>Express</code>,{" "}
          <code>Mongoose</code>, and <code>Multer</code>.
        </p>
      </header>

      {/* Accordion for Steps */}
      <div className="accordion" id="uploadGuide">
        {/* Step 1 */}
        <AccordionItem
          title="Model (Customer.js)"
          color="text-primary"
          code={`const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  mobile: { type: String },
  image: { type: String }
});

module.exports = mongoose.model("Customer", CustomerSchema);`}
          eventKey="step1"
        />

        {/* Step 2 */}
        <AccordionItem
          title="Image Upload Setup (multer)"
          color="text-success"
          code={`const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });
module.exports = upload;`}
          eventKey="step2"
        />

        {/* Step 3 */}
        <AccordionItem
          title="Controller (customerRoutes.js)"
          color="text-warning"
          code={`const express = require("express");
const Customer = require("../models/Customer");
const upload = require("../middleware/upload");
const router = express.Router();

// Get all
router.get("/", async (req, res) => {
  const customers = await Customer.find();
  res.json(customers);
});

// Get by Id
router.get("/:id", async (req, res) => {
  const customer = await Customer.findById(req.params.id);
  res.json(customer);
});

// Add
router.post("/", upload.single("image"), async (req, res) => {
  const newCust = new Customer({
    name: req.body.name,
    email: req.body.email,
    mobile: req.body.mobile,
    image: req.file ? req.file.filename : null
  });
  await newCust.save();
  res.json(newCust);
});

// Update
router.put("/:id", upload.single("image"), async (req, res) => {
  const cust = await Customer.findById(req.params.id);
  cust.name = req.body.name;
  cust.email = req.body.email;
  cust.mobile = req.body.mobile;
  if (req.file) cust.image = req.file.filename;
  await cust.save();
  res.json(cust);
});

// Delete
router.delete("/:id", async (req, res) => {
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

module.exports = router;`}
          eventKey="step3"
        />

        {/* Step 4 */}
        <AccordionItem
          title="Server Setup (server.js)"
          color="text-danger"
          code={`const express = require("express");
const mongoose = require("mongoose");
const customerRoutes = require("./routes/customerRoutes");

const app = express();
app.use(express.json());
app.use("/uploads", express.static("uploads")); // serve uploaded images
app.use("/api/customers", customerRoutes);

mongoose.connect("mongodb://localhost:27017/CustomerDb")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

app.listen(5000, () => console.log("Server running on port 5000"));`}
          eventKey="step4"
        />
      </div>

      {/* API Endpoints */}
      <div className="card mt-4 shadow-sm">
        <div className="card-header bg-info text-white fw-bold">
          Example API Endpoints
        </div>
        <div className="card-body small">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <code>GET http://localhost:7070/api/customers</code> – Retrieves
              all customers
            </li>
            <li className="list-group-item">
              <code>GET http://localhost:7070/api/customers/{"{id}"}</code> –
              Retrieves a customer by ID
            </li>
            <li className="list-group-item">
              <code>POST http://localhost:7070/api/customers</code> – Adds a new
              customer (form-data with image)
            </li>
            <li className="list-group-item">
              <code>PUT http://localhost:7070/api/customers/{"{id}"}</code> –
              Updates an existing customer
            </li>
            <li className="list-group-item">
              <code>DELETE http://localhost:7070/api/customers/{"{id}"}</code> –
              Deletes a customer
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function AccordionItem({ title, color, code, eventKey }) {
  return (
    <div className="accordion-item">
      <h2 className="accordion-header" id={`heading${eventKey}`}>
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse${eventKey}`}
          aria-expanded="false"
          aria-controls={`collapse${eventKey}`}
        >
          <span className={`${color} fw-bold`}>{title}</span>
        </button>
      </h2>
      <div
        id={`collapse${eventKey}`}
        className="accordion-collapse collapse"
        data-bs-parent="#uploadGuide"
      >
        <div className="accordion-body">
          <CodeBlock>{code}</CodeBlock>
        </div>
      </div>
    </div>
  );
}

function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border shadow-sm overflow-auto small">
      <code>{children}</code>
    </pre>
  );
}

export default Nodeimageupload;
