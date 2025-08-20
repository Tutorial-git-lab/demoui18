import "bootstrap/dist/css/bootstrap.min.css";

function Nodeprojectsetup() {
  return (
    <div className="container py-5 bg-light">
      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold text-success border-bottom border-3 border-success pb-2">
          Node.js Express API Project Setup
        </h2>
        <p className="text-muted mt-2">
          Step-by-step guide for setting up a Node.js + Express project with
          MongoDB.
        </p>
      </div>

      {/* Prerequisites */}
      <SectionBlock title="Prerequisites" color="primary">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Install <b>Node.js</b> (v18 or later)
          </li>
          <li className="list-group-item">
            Install <b>npm</b> (comes with Node.js)
          </li>
          <li className="list-group-item">
            Install <b>MongoDB</b> / MySQL / PostgreSQL
          </li>
          <li className="list-group-item">Code Editor (VS Code recommended)</li>
        </ul>
      </SectionBlock>

      {/* Step 1 */}
      <SectionBlock title="1. Create Node.js API Project" color="success">
        <CodeBlock>
          {`# Create a new project
mkdir my-node-api && cd my-node-api

# Initialize package.json
npm init -y

# Install dependencies
npm install express cors mongoose dotenv
npm install --save-dev nodemon`}
        </CodeBlock>
      </SectionBlock>

      {/* Step 2 */}
      <SectionBlock title="2. Folder Structure" color="warning">
        <CodeBlock>
          {`my-node-api/
 ┣ 📂config/        → database connection
 ┣ 📂models/        → mongoose models
 ┣ 📂routes/        → API routes
 ┣ 📂controllers/   → route handlers
 ┣ 📜server.js      → main entry point`}
        </CodeBlock>
      </SectionBlock>

      {/* Step 3 */}
      <SectionBlock title="3. server.js" color="danger">
        <CodeBlock>
          {`import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

// Routes
import customerRoutes from "./routes/customerRoutes.js";
app.use("/api/customers", customerRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(\`Server running on port \${PORT}\`));`}
        </CodeBlock>
      </SectionBlock>

      {/* Step 4 */}
      <SectionBlock title="4. config/db.js" color="purple">
        <CodeBlock>
          {`import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;`}
        </CodeBlock>
      </SectionBlock>

      {/* Step 5 */}
      <SectionBlock title="5. .env file" color="info">
        <CodeBlock>
          {`PORT=5000
MONGO_URI=mongodb://localhost:27017/mydb`}
        </CodeBlock>
      </SectionBlock>

      {/* Step 6 */}
      <SectionBlock title="6. Run Project" color="success">
        <CodeBlock>
          {`# Development mode
npx nodemon server.js

# Production mode
node server.js`}
        </CodeBlock>
      </SectionBlock>
    </div>
  );
}

// Section Block with Bootstrap styles
function SectionBlock({ title, color, children }) {
  return (
    <div className="mb-4">
      <h5 className={`fw-bold text-${color} mb-3`}>{title}</h5>
      <div>{children}</div>
    </div>
  );
}

// Code Block styled with Bootstrap
function CodeBlock({ children }) {
  return (
    <pre className="bg-dark text-success p-3 rounded shadow-sm">
      <code>{children}</code>
    </pre>
  );
}

export default Nodeprojectsetup;
