import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function CicdpipelinesNode() {
  return (
    <div className="container my-5">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">
          📘 Jenkins CI/CD Pipeline for Node.js API
        </h2>
        <p className="text-muted">
          A step-by-step guide to automate build, test, and deployment.
        </p>
      </div>

      {/* Project Setup */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-success text-white fw-bold">
          1. ✅ Project Setup
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`# Clone your Node.js API repository
git clone https://github.com/username/MyNodeAPI.git
cd MyNodeAPI

# Install dependencies
npm install

# Run locally to ensure it works
npm run dev or node index.js`}
            </code>
          </pre>
        </div>
      </div>

      {/* Jenkins Pipeline */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-info text-white fw-bold">
          2. 🔹 Jenkins Pipeline (Jenkinsfile)
        </div>
        <div className="card-body">
          <pre className="bg-dark text-white p-3 rounded overflow-auto">
            <code>
              {`pipeline {
    agent any

    environment {
        NODE_HOME = "/usr/local/bin/node"
        PATH = "{NODE_HOME}:{env.PATH}"
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/username/MyNodeAPI.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Deploy') {
            steps {
                sh 'scp -r dist/* user@server:/var/www/MyNodeAPI'
                sh 'ssh user@server "pm2 restart mynodeapi"'
            }
        }
    }

    post {
        success {
            echo '✅ Pipeline completed successfully!'
        }
        failure {
            echo '❌ Pipeline failed!'
        }
    }
}`}
            </code>
          </pre>
        </div>
      </div>

      {/* Steps Explained */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-warning fw-bold">
          3. ✅ Steps Explained
        </div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              🔹 <b>Checkout:</b> Pulls the latest code from GitHub.
            </li>
            <li className="list-group-item">
              🔹 <b>Install Dependencies:</b> Runs <code>npm install</code> to
              fetch all packages.
            </li>
            <li className="list-group-item">
              🔹 <b>Lint:</b> Checks code quality using ESLint.
            </li>
            <li className="list-group-item">
              🔹 <b>Test:</b> Runs unit tests using <code>npm test</code>.
            </li>
            <li className="list-group-item">
              🔹 <b>Build:</b> Compiles/transpiles code (e.g., TypeScript or
              Babel).
            </li>
            <li className="list-group-item">
              🔹 <b>Deploy:</b> Copies files to the server and restarts Node.js
              app using PM2.
            </li>
          </ul>
        </div>
      </div>

      {/* Notes */}
      <div className="alert alert-info">
        <h5 className="fw-bold">⚡ Notes</h5>
        <ul>
          <li>Ensure Node.js and npm are installed on Jenkins agent.</li>
          <li>
            Update deployment path and PM2 app name according to your server.
          </li>
          <li>Use environment variables for sensitive credentials.</li>
          <li>
            Docker or Kubernetes deployment can be added in the Deploy stage if
            required.
          </li>
        </ul>
      </div>
    </div>
  );
}
