import "bootstrap/dist/css/bootstrap.min.css";

function Nodegoogleauth() {
  return (
    <div className="container my-5">
      {/* Header */}
      <div className="text-center mb-4">
        <h1 className="fw-bold text-primary">
          Google Authentication in Node.js API
        </h1>
        <p className="text-muted small">
          Implement Google OAuth authentication in a Node.js (Express) API with
          MongoDB.
        </p>
      </div>

      {/* Step 1 */}
      <Section title="Install Required Packages" variant="success">
        <CodeBlock>
          {`npm install express mongoose passport passport-google-oauth20 express-session`}
        </CodeBlock>
      </Section>

      {/* Step 2 */}
      <Section title="Setup Express App" variant="danger">
        <CodeBlock>
          {`const express = require("express");
const mongoose = require("mongoose");
const passport = require("passport");
const session = require("express-session");
const GoogleStrategy = require("passport-google-oauth20").Strategy;

const app = express();
mongoose.connect("mongodb://localhost:27017/googleAuthDB");

const User = mongoose.model("User", new mongoose.Schema({
  googleId: String,
  name: String,
  email: String,
  picture: String
}));

// Passport Config
passport.use(new GoogleStrategy({
    clientID: "YOUR_GOOGLE_CLIENT_ID",
    clientSecret: "YOUR_GOOGLE_CLIENT_SECRET",
    callbackURL: "/auth/google/callback"
  },
  async (accessToken, refreshToken, profile, done) => {
    let user = await User.findOne({ googleId: profile.id });
    if (!user) {
      user = await User.create({
        googleId: profile.id,
        name: profile.displayName,
        email: profile.emails[0].value,
        picture: profile.photos[0].value
      });
    }
    return done(null, user);
  }
));

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser((id, done) => User.findById(id, done));

// Middleware
app.use(session({ secret: "secret", resave: false, saveUninitialized: false }));
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.get("/auth/google", passport.authenticate("google", { scope: ["profile", "email"] }));

app.get("/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.send("Logged in as " + req.user.name);
  }
);

app.listen(5000, () => console.log("Server running on http://localhost:7070"));`}
        </CodeBlock>
      </Section>

      {/* Step 3 */}
      <Section title="React Component for Google Login" variant="warning">
        <CodeBlock>
          {`import React from "react";

function GoogleLoginButton() {
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:7070/auth/google";
  };

  return (
    <button onClick={handleGoogleLogin} className="btn btn-danger">
      <i className="bi bi-google me-2"></i> Login with Google
    </button>
  );
}

export default GoogleLoginButton;`}
        </CodeBlock>
      </Section>

      {/* Step 4 */}
      <Section title="Summary" variant="info">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Google OAuth implemented with <b>passport-google-oauth20</b>.
          </li>
          <li className="list-group-item">
            User details are stored in <b>MongoDB</b>.
          </li>
          <li className="list-group-item">
            Frontend simply redirects to <code>/auth/google</code> for login.
          </li>
          <li className="list-group-item">
            Session-based authentication can be extended with JWT for APIs.
          </li>
        </ul>
      </Section>
    </div>
  );
}

/* Reusable Section */
function Section({ title, variant, children }) {
  return (
    <div className="card mb-4 shadow-sm">
      <div className={`card-header bg-${variant} text-white fw-bold`}>
        {title}
      </div>
      <div className="card-body">{children}</div>
    </div>
  );
}

/* Code Block */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border">
      <code>{children}</code>
    </pre>
  );
}

export default Nodegoogleauth;
