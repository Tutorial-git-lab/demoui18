import "bootstrap/dist/css/bootstrap.min.css";

function Nodejwtauth() {
  return (
    <div className="container py-5">
      {/* Header */}
      <header className="mb-4 border-bottom pb-3">
        <h1 className="h4 fw-bold text-success">
          JWT Authentication in Node.js API
        </h1>
        <p className="text-muted small">
          Implement JWT-based authentication using Node.js (Express + MongoDB)
          and React frontend.
        </p>
      </header>

      {/* Step 1 */}
      <Section title="Step 1: Install Packages" color="text-success">
        <CodeBlock>
          {`npm install express mongoose bcryptjs jsonwebtoken cors body-parser`}
        </CodeBlock>
      </Section>

      {/* Step 2 */}
      <Section title="Step 2: User Model (Mongoose)" color="text-primary">
        <CodeBlock>
          {`const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true } // hashed password
});

module.exports = mongoose.model("User", userSchema);`}
        </CodeBlock>
      </Section>

      {/* Step 3 */}
      <Section title="Step 3: Auth API (Express + JWT)" color="text-warning">
        <CodeBlock>
          {`const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("./models/User");
const app = express();

app.use(express.json());
const secretKey = "YourSuperSecretKey123!";

// Register User
app.post("/api/auth/register", async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = new User({ username, password: hashed });
  await user.save();
  res.json({ message: "User registered" });
});

// Login User
app.post("/api/auth/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ id: user._id, username: user.username }, secretKey, { expiresIn: "2h" });
  res.json({ token });
});

// Protected Route
app.get("/api/protected", (req, res) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(403).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, secretKey, (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid token" });
    res.json({ message: "Protected data access granted", user: decoded });
  });
});

mongoose.connect("mongodb://localhost:27017/jwtDemo").then(() => {
  app.listen(5000, () => console.log("Server running on port 5000"));
});`}
        </CodeBlock>
      </Section>

      {/* Step 4 */}
      <Section title="Step 4: React Login Component" color="text-danger">
        <CodeBlock>
          {`import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    const response = await axios.post("http://localhost:5000/api/auth/login", { username, password });
    localStorage.setItem("token", response.data.token);
    alert("Login successful!");
  };

  return (
    <form onSubmit={handleLogin} className="p-3 border rounded bg-light">
      <div className="mb-2">
        <input type="text" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
      </div>
      <div className="mb-2">
        <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
      </div>
      <button type="submit" className="btn btn-success w-100">Login</button>
    </form>
  );
}

export default Login;`}
        </CodeBlock>
      </Section>

      {/* Step 5 */}
      <Section title="Step 5: Using JWT in API Calls" color="text-purple">
        <CodeBlock>
          {`const token = localStorage.getItem("token");
const response = await axios.get("http://localhost:7070/api/protected", {
  headers: { Authorization: \`Bearer \${token}\` }
});`}
        </CodeBlock>
      </Section>

      {/* Step 6 */}
      <Section title="Step 6: Summary" color="text-success">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Users register with username/password (password hashed).
          </li>
          <li className="list-group-item">
            On login, JWT token is generated and stored in localStorage.
          </li>
          <li className="list-group-item">
            Frontend attaches token in Authorization header for secure API
            calls.
          </li>
          <li className="list-group-item">
            Protected APIs only accessible with valid JWT.
          </li>
        </ul>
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
    <pre className="bg-dark text-white p-3 rounded small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Nodejwtauth;
