import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function CicdpipelinesReact() {
  return (
    <div className="container my-4">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">
          📘 Jenkins CI/CD Pipeline for React.js Web Application
        </h2>
      </div>

      {/* Project Setup */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-primary text-white fw-bold">
          1. ✅ Project Setup
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`# Clone your React project
git clone https://github.com/username/MyReactApp.git
cd MyReactApp

# Install dependencies
npm install

# Run locally to verify
npm start`}
            </code>
          </pre>
        </div>
      </div>

      {/* Jenkinsfile */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-success text-white fw-bold">
          2. 🔹 Jenkinsfile (Pipeline Script)
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded overflow-auto">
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
                git branch: 'main', url: 'https://github.com/username/MyReactApp.git'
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
                sh 'npm test -- --watchAll=false'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Deploy') {
            steps {
                // Example deployment (update according to your server)
                sh 'scp -r build/* user@server:/var/www/MyReactApp'
                sh 'ssh user@server "pm2 restart reactapp"'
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
          3. ✅ Pipeline Steps Explained
        </div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              🔹 <b>Checkout:</b> Pulls the latest code from GitHub.
            </li>
            <li className="list-group-item">
              🔹 <b>Install Dependencies:</b> Runs <code>npm install</code> to
              fetch required packages.
            </li>
            <li className="list-group-item">
              🔹 <b>Lint:</b> Checks code quality using ESLint.
            </li>
            <li className="list-group-item">
              🔹 <b>Test:</b> Runs unit tests once (
              <code>--watchAll=false</code> for CI).
            </li>
            <li className="list-group-item">
              🔹 <b>Build:</b> Creates a production-ready build in the{" "}
              <code>build/</code> folder.
            </li>
            <li className="list-group-item">
              🔹 <b>Deploy:</b> Copies build files to the server and restarts
              the app using PM2.
            </li>
          </ul>
        </div>
      </div>

      {/* Notes */}
      <div className="card shadow-sm mb-5">
        <div className="card-header bg-info text-white fw-bold">
          4. ⚡ Notes
        </div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              Ensure Node.js, npm, and PM2 are installed on Jenkins
              agent/server.
            </li>
            <li className="list-group-item">
              Update server path and PM2 app name according to your environment.
            </li>
            <li className="list-group-item">
              Use environment variables for sensitive credentials.
            </li>
            <li className="list-group-item">
              Optional: Integrate Docker for containerized deployment.
            </li>
          </ul>
        </div>
      </div>

      <div className="alert alert-success text-center fw-bold">
        🚀 Your Jenkins CI/CD Pipeline for React.js is ready!
      </div>
    </div>
  );
}
