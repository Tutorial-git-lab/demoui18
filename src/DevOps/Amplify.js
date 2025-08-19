import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Amplify() {
  return (
    <div className="container my-4">
      {/* Header */}
      <div className="text-center mb-4">
        <h1 className="fw-bold text-primary border-bottom pb-2 d-inline-block">
          🚀 Deploy React App using AWS Amplify
        </h1>
        <p className="text-muted mt-2">
          Step-by-step guide to deploy your React app easily using AWS Amplify.
        </p>
      </div>

      {/* 1. Prerequisites */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title text-primary">1️⃣ Prerequisites</h5>
          <ul className="list-group list-group-flush mb-3">
            <li className="list-group-item">
              AWS account with Amplify permissions
            </li>
            <li className="list-group-item">Node.js and npm installed</li>
            <li className="list-group-item">
              React app ready in your local workspace
            </li>
            <li className="list-group-item">
              GitHub, Bitbucket, or GitLab repository
            </li>
          </ul>
          <pre className="bg-dark text-success p-3 rounded small">
            {`npx create-react-app my-app
cd my-app
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/my-app.git
git push -u origin main`}
          </pre>
        </div>
      </div>

      {/* 2. Deploy via AWS Console */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title text-primary">
            2️⃣ Deploy via AWS Console{" "}
            <span className="badge bg-success">CI/CD</span>
          </h5>
          <ol className="list-group list-group-numbered">
            <li className="list-group-item">
              Sign in to AWS Management Console → Amplify Hosting
            </li>
            <li className="list-group-item">Create new app → Host web app</li>
            <li className="list-group-item">
              Connect Git provider and select repo/branch
            </li>
            <li className="list-group-item">
              Amplify auto-detects build settings
            </li>
            <li className="list-group-item">
              Click <em>Save and Deploy</em>
            </li>
            <li className="list-group-item">
              Wait for live <code>*.amplifyapp.com</code> URL
            </li>
            <li className="list-group-item">
              Push to branch for auto-deployment
            </li>
          </ol>
        </div>
      </div>

      {/* 3. Deploy via Amplify CLI */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title text-primary">
            3️⃣ Alternative: Deploy via Amplify CLI
          </h5>
          <pre className="bg-dark text-success p-3 rounded small">
            {`npm install -g @aws-amplify/cli
amplify configure
amplify init
amplify add hosting
amplify publish`}
          </pre>
        </div>
      </div>

      {/* 4. How It Works */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title text-primary">4️⃣ How It Works</h5>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>Console approach:</strong> Git-based CI/CD – commits
              trigger automatic build & deploy.
            </li>
            <li className="list-group-item">
              <strong>CLI approach:</strong> Direct S3/CloudFront upload – quick
              one-off deployments.
            </li>
          </ul>
        </div>
      </div>

      {/* 5. Post-Deployment */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title text-primary">
            5️⃣ Post-Deployment & Troubleshooting
          </h5>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              Visit the host URL from console/CLI output
            </li>
            <li className="list-group-item">
              Push updates to redeploy automatically
            </li>
            <li className="list-group-item">
              Adjust build settings if output path mismatches
            </li>
            <li className="list-group-item">
              Fix access errors by checking <code>amplify.yml</code>
            </li>
          </ul>
        </div>
      </div>

      {/* 6. amplify.yml */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title text-primary">
            6️⃣ amplify.yml <span className="badge bg-dark">Config</span>
          </h5>
          <pre className="bg-dark text-success p-3 rounded small">
            {`version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: build
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*

# Optional: pin Node version
# backend:
#   phases:
#     build:
#       commands:
#         - nvm use 18 || nvm install 18`}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default Amplify;
