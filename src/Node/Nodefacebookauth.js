import "bootstrap/dist/css/bootstrap.min.css";

function Nodefacebookauth() {
  return (
    <div className="container py-5">
      {/* Header */}
      <header className="mb-4 pb-3 border-bottom">
        <h1 className="h4 fw-bold text-primary">
          Facebook Authentication in Node.js API
        </h1>
        <p className="text-muted small">
          Implement Facebook OAuth authentication using Node.js (Express +
          Passport.js) API and React frontend.
        </p>
      </header>

      {/* Step 1: Install Packages */}
      <Section title="Install Required Packages" color="text-primary">
        <CodeBlock>{`npm install express passport passport-facebook express-session cors`}</CodeBlock>
      </Section>

      {/* Step 2: Backend Setup */}
      <Section title="Backend Setup (server.js)" color="text-success">
        <CodeBlock>{`const express = require("express");
const passport = require("passport");
const FacebookStrategy = require("passport-facebook").Strategy;
const session = require("express-session");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(session({ secret: "SECRET", resave: false, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());

passport.use(new FacebookStrategy({
    clientID: "YOUR_FACEBOOK_APP_ID",
    clientSecret: "YOUR_FACEBOOK_APP_SECRET",
    callbackURL: "http://localhost:5000/auth/facebook/callback",
    profileFields: ["id", "displayName", "emails"]
  },
  function(accessToken, refreshToken, profile, done) {
    return done(null, profile);
  }
));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

app.get("/auth/facebook", passport.authenticate("facebook", { scope: ["email"] }));

app.get("/auth/facebook/callback", 
  passport.authenticate("facebook", { failureRedirect: "/" }),
  (req, res) => {
    res.json(req.user); // send profile back to frontend
  }
);

app.listen(7070, () => console.log("Server running on http://localhost:7070"));`}</CodeBlock>
      </Section>

      {/* Step 3: React Component */}
      <Section title="React Component for Facebook Login" color="text-danger">
        <CodeBlock>{`import React from "react";

function FacebookLoginButton() {
  const handleFacebookLogin = () => {
    window.location.href = "http://localhost:7070/auth/facebook";
  };

  return (
    <button 
      onClick={handleFacebookLogin} 
      className="btn btn-primary shadow-sm">
      <i className="bi bi-facebook me-2"></i>
      Login with Facebook
    </button>
  );
}

export default FacebookLoginButton;`}</CodeBlock>
      </Section>

      {/* Step 4: Summary */}
      <Section title="Summary" color="text-info">
        <ul className="list-group list-group-flush small">
          <li className="list-group-item">
            Backend uses <strong>Passport.js</strong> with Facebook strategy.
          </li>
          <li className="list-group-item">
            Frontend redirects to backend <code>/auth/facebook</code> to trigger
            OAuth flow.
          </li>
          <li className="list-group-item">
            After successful login, backend returns user profile (or JWT).
          </li>
          <li className="list-group-item">
            You can extend it to save users in MongoDB.
          </li>
        </ul>
      </Section>
    </div>
  );
}

// Section Component
function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <h6 className={`fw-bold mb-2 ${color}`}>{title}</h6>
      {children}
    </section>
  );
}

// CodeBlock Component
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Nodefacebookauth;
