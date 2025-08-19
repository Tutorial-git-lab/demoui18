import "bootstrap/dist/css/bootstrap.min.css";

export default function CicdpipelinesNext() {
  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">
        📘 Jenkins CI/CD Pipeline for{" "}
        <span className="text-primary">Next.js</span> Web Application
      </h2>

      {/* Section 1 */}
      <div className="card mb-4 shadow-sm border-0">
        <div className="card-header bg-primary text-white fw-bold">
          1️⃣ Project Setup
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`# Clone your Next.js project
git clone https://github.com/username/MyNextApp.git
cd MyNextApp

# Install dependencies
npm install

# Run locally to verify
npm run dev`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 2 */}
      <div className="card mb-4 shadow-sm border-0">
        <div className="card-header bg-success text-white fw-bold">
          2️⃣ Jenkins Pipeline (Jenkinsfile)
        </div>
        <div className="card-body">
          <pre className="bg-dark text-white p-3 rounded">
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
                git branch: 'main', url: 'https://github.com/username/MyNextApp.git'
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

        stage('Export/Deploy') {
            steps {
                sh 'npm run export'
                sh 'scp -r out/* user@server:/var/www/MyNextApp'
                sh 'ssh user@server "pm2 restart nextapp"'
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

      {/* Section 3 */}
      <div className="card mb-4 shadow-sm border-0">
        <div className="card-header bg-info text-dark fw-bold">
          3️⃣ Steps Explained
        </div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              🔹 <b>Checkout:</b> Pulls the latest code from GitHub.
            </li>
            <li className="list-group-item">
              🔹 <b>Install Dependencies:</b> Runs <code>npm install</code> to
              fetch packages.
            </li>
            <li className="list-group-item">
              🔹 <b>Lint:</b> Checks code quality using ESLint.
            </li>
            <li className="list-group-item">
              🔹 <b>Test:</b> Runs unit tests.
            </li>
            <li className="list-group-item">
              🔹 <b>Build:</b> Builds the Next.js application.
            </li>
            <li className="list-group-item">
              🔹 <b>Export/Deploy:</b> Generates static files with{" "}
              <code>npm run export</code> and deploys to server.
            </li>
          </ul>
        </div>
      </div>

      {/* Section 4 */}
      <div className="card mb-4 shadow-sm border-0">
        <div className="card-header bg-warning text-dark fw-bold">⚡ Notes</div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              ✅ Ensure Node.js and npm are installed on Jenkins agent.
            </li>
            <li className="list-group-item">
              ✅ Update deployment path & PM2 app name as per your server.
            </li>
            <li className="list-group-item">
              ✅ For SSR deployment, consider Vercel, Docker, or PM2.
            </li>
            <li className="list-group-item">
              ✅ Use environment variables for sensitive credentials.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
