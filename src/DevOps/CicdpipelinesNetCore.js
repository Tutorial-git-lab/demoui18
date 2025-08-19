import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function CicdpipelinesNetCore() {
  return (
    <div className="container py-4">
      <h2 className="text-center mb-4 text-primary fw-bold">
        📘 Jenkins CI/CD Pipeline for .NET Core API
      </h2>

      <div className="accordion" id="cicdAccordion">
        {/* Step 1 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button
              className="accordion-button fw-bold"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
            >
              ✅ 1. Install Jenkins & Prerequisites
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#cicdAccordion"
          >
            <div className="accordion-body">
              <pre className="bg-light p-3 rounded">
                <code>
                  {`# Install .NET SDK
wget https://dot.net/v1/dotnet-install.sh -O dotnet-install.sh
chmod +x dotnet-install.sh
./dotnet-install.sh --channel 7.0

# Verify installation
dotnet --version

# Jenkins installation (Linux example)
sudo apt update && sudo apt install openjdk-11-jdk -y
wget -q -O - https://pkg.jenkins.io/debian/jenkins.io.key | sudo apt-key add -
sudo sh -c 'echo deb https://pkg.jenkins.io/debian-stable binary/ > /etc/apt/sources.list.d/jenkins.list'
sudo apt update
sudo apt install jenkins -y
sudo systemctl start jenkins
sudo systemctl enable jenkins`}
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingTwo">
            <button
              className="accordion-button collapsed fw-bold"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
            >
              🔧 2. Install Required Jenkins Plugins
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#cicdAccordion"
          >
            <div className="accordion-body">
              <ul className="list-group">
                <li className="list-group-item">✔ Git plugin</li>
                <li className="list-group-item">✔ Pipeline</li>
                <li className="list-group-item">✔ MSBuild plugin (optional)</li>
                <li className="list-group-item">
                  ✔ Email Extension (optional)
                </li>
                <li className="list-group-item">
                  ✔ Docker Pipeline (optional)
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingThree">
            <button
              className="accordion-button collapsed fw-bold"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
            >
              🔑 3. Configure Jenkins Credentials
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#cicdAccordion"
          >
            <div className="accordion-body">
              <pre className="bg-light p-3 rounded">
                <code>
                  {`- Add GitHub/GitLab personal access token for code checkout
- Add SSH keys for deployment server (Linux/Windows)
- Add secrets for environment variables (DB connection string, API keys, etc.)`}
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* Step 4 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingFour">
            <button
              className="accordion-button collapsed fw-bold"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFour"
            >
              ⚛️ 4. Prepare .NET Core API Project
            </button>
          </h2>
          <div
            id="collapseFour"
            className="accordion-collapse collapse"
            data-bs-parent="#cicdAccordion"
          >
            <div className="accordion-body">
              <pre className="bg-light p-3 rounded">
                <code>
                  {`dotnet new webapi -n MyDotnetAPI
cd MyDotnetAPI
dotnet restore
dotnet build
dotnet run

# Push project to GitHub or GitLab`}
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* Step 5 - Pipeline */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingFive">
            <button
              className="accordion-button collapsed fw-bold"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFive"
            >
              📂 5. Create Jenkins Pipeline (Jenkinsfile)
            </button>
          </h2>
          <div
            id="collapseFive"
            className="accordion-collapse collapse"
            data-bs-parent="#cicdAccordion"
          >
            <div className="accordion-body">
              <pre className="bg-dark text-white p-3 rounded">
                <code>
                  {`pipeline {
  agent any
  environment {
    DOTNET_HOME = "/usr/share/dotnet"
    PATH = "{DOTNET_HOME}:{env.PATH}"
  }
  stages {
    stage('Checkout') {
      steps { git branch: 'main', url: 'https://github.com/username/MyDotnetAPI.git' }
    }
    stage('Restore') { steps { sh 'dotnet restore' } }
    stage('Build') { steps { sh 'dotnet build --configuration Release' } }
    stage('Test') { steps { sh 'dotnet test --no-build --verbosity normal' } }
    stage('Publish') { steps { sh 'dotnet publish -c Release -o ./publish' } }
    stage('Deploy') {
      steps {
        sh 'scp -r ./publish user@server:/var/www/mydotnetapi'
        // Or with Docker:
        // sh 'docker build -t mydotnetapi:latest .'
        // sh 'docker run -d -p 5000:5000 mydotnetapi:latest'
      }
    }
  }
  post {
    success { echo "✅ Pipeline Successful" }
    failure { echo "❌ Pipeline Failed" }
  }
}`}
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* Step 6 - Explanation */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingSix">
            <button
              className="accordion-button collapsed fw-bold"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseSix"
            >
              📝 6. Pipeline Steps Explanation
            </button>
          </h2>
          <div
            id="collapseSix"
            className="accordion-collapse collapse"
            data-bs-parent="#cicdAccordion"
          >
            <div className="accordion-body">
              <ul className="list-group">
                <li className="list-group-item">
                  🔹 <b>Checkout:</b> Pulls code from Git repository
                </li>
                <li className="list-group-item">
                  🔹 <b>Restore:</b> Runs <code>dotnet restore</code>
                </li>
                <li className="list-group-item">
                  🔹 <b>Build:</b> Builds API in Release config
                </li>
                <li className="list-group-item">
                  🔹 <b>Test:</b> Executes tests
                </li>
                <li className="list-group-item">
                  🔹 <b>Publish:</b> Creates output for deployment
                </li>
                <li className="list-group-item">
                  🔹 <b>Deploy:</b> Deploy to server or Docker
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Step 7 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingSeven">
            <button
              className="accordion-button collapsed fw-bold"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseSeven"
            >
              🔄 7. Trigger Pipeline Automatically
            </button>
          </h2>
          <div
            id="collapseSeven"
            className="accordion-collapse collapse"
            data-bs-parent="#cicdAccordion"
          >
            <div className="accordion-body">
              <ul>
                <li>
                  Enable <b>"Build when a change is pushed to GitHub"</b>
                </li>
                <li>Optionally, schedule nightly builds with cron syntax</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Step 8 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingEight">
            <button
              className="accordion-button collapsed fw-bold"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseEight"
            >
              ✅ 8. Summary
            </button>
          </h2>
          <div
            id="collapseEight"
            className="accordion-collapse collapse"
            data-bs-parent="#cicdAccordion"
          >
            <div className="accordion-body">
              <ul className="list-group">
                <li className="list-group-item">
                  ⚛️ Automated CI/CD with Jenkins
                </li>
                <li className="list-group-item">
                  🔹 Includes restore, build, test, publish & deploy
                </li>
                <li className="list-group-item">
                  🚀 Deploy to server or Docker container
                </li>
                <li className="list-group-item">
                  ✅ Quick feedback on build/test success/failure
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
