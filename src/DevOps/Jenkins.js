import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Jenkins() {
  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">📘 Jenkins Setup for CI/CD Pipelines</h2>

      {/* Accordion for steps */}
      <div className="accordion" id="jenkinsAccordion">
        {/* 1. Jenkins Setup */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
            >
              1. ✅ Jenkins Setup
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#jenkinsAccordion"
          >
            <div className="accordion-body">
              <pre className="bg-light p-3 rounded">
                {`# Install Jenkins on Linux
wget -q -O - https://pkg.jenkins.io/debian/jenkins.io.key | sudo apt-key add -
sudo sh -c 'echo deb https://pkg.jenkins.io/debian-stable binary/ > /etc/apt/sources.list.d/jenkins.list'
sudo apt update
sudo apt install jenkins
sudo systemctl start jenkins
sudo systemctl enable jenkins
# Access Jenkins: http://localhost:8080`}
              </pre>
            </div>
          </div>
        </div>

        {/* 2. Plugins */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingTwo">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
            >
              2. 📦 Install Required Plugins
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#jenkinsAccordion"
          >
            <div className="accordion-body">
              <ul className="list-group">
                <li className="list-group-item">Git Plugin</li>
                <li className="list-group-item">Pipeline</li>
                <li className="list-group-item">GitHub Integration</li>
                <li className="list-group-item">NodeJS Plugin</li>
                <li className="list-group-item">MSBuild Plugin (.NET Core)</li>
                <li className="list-group-item">Docker Pipeline Plugin</li>
                <li className="list-group-item">Email Extension (optional)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3. Credentials */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingThree">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
            >
              3. 🔑 Configure Credentials
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#jenkinsAccordion"
          >
            <div className="accordion-body">
              <ul className="list-group">
                <li className="list-group-item">
                  GitHub / GitLab access token
                </li>
                <li className="list-group-item">AWS (Access Key & Secret)</li>
                <li className="list-group-item">Docker Registry</li>
                <li className="list-group-item">.NET NuGet feed credentials</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 4. Pipelines */}
        {[
          {
            id: "four",
            title: "4. ⚡ .NET Core API Pipeline",
            code: `pipeline {
  agent any
  stages {
    stage('Checkout') { steps { git 'https://github.com/username/dotnet-api.git' } }
    stage('Restore') { steps { sh 'dotnet restore' } }
    stage('Build') { steps { sh 'dotnet build --configuration Release' } }
    stage('Test') { steps { sh 'dotnet test' } }
    stage('Publish') { steps { sh 'dotnet publish -c Release -o ./publish' } }
    stage('Deploy') { steps { sh 'scp -r ./publish user@server:/var/www/dotnet-api' } }
  }
  post {
    success { echo '✅ .NET Core API CI/CD Successful' }
    failure { echo '❌ Build Failed!' }
  }
}`,
          },
          {
            id: "five",
            title: "5. ⚡ Node.js API Pipeline",
            code: `pipeline {
  agent any
  stages {
    stage('Checkout') { steps { git 'https://github.com/username/node-api.git' } }
    stage('Install Dependencies') { steps { sh 'npm install' } }
    stage('Test') { steps { sh 'npm run test' } }
    stage('Build') { steps { sh 'npm run build' } }
    stage('Deploy') { steps { sh 'scp -r ./dist user@server:/var/www/node-api' } }
  }
  post {
    success { echo '✅ Node.js API CI/CD Successful' }
    failure { echo '❌ Build Failed!' }
  }
}`,
          },
          {
            id: "six",
            title: "6. ⚡ React App Pipeline",
            code: `pipeline {
  agent any
  stages {
    stage('Checkout') { steps { git 'https://github.com/username/react-app.git' } }
    stage('Install') { steps { sh 'npm install' } }
    stage('Build') { steps { sh 'npm run build' } }
    stage('Deploy') { steps { sh 'scp -r ./build user@server:/var/www/react-app' } }
  }
  post {
    success { echo '✅ React App CI/CD Successful' }
    failure { echo '❌ Build Failed!' }
  }
}`,
          },
          {
            id: "seven",
            title: "7. ⚡ Next.js App Pipeline",
            code: `pipeline {
  agent any
  stages {
    stage('Checkout') { steps { git 'https://github.com/username/next-app.git' } }
    stage('Install') { steps { sh 'npm install' } }
    stage('Build') { steps { sh 'npm run build' } }
    stage('Export (Optional)') { steps { sh 'npm run export' } }
    stage('Deploy') { steps { sh 'scp -r ./out user@server:/var/www/next-app' } }
  }
  post {
    success { echo '✅ Next.js CI/CD Successful' }
    failure { echo '❌ Build Failed!' }
  }
}`,
          },
        ].map((pipeline, index) => (
          <div className="accordion-item" key={index}>
            <h2 className="accordion-header" id={`heading${pipeline.id}`}>
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${pipeline.id}`}
              >
                {pipeline.title}
              </button>
            </h2>
            <div
              id={`collapse${pipeline.id}`}
              className="accordion-collapse collapse"
              data-bs-parent="#jenkinsAccordion"
            >
              <div className="accordion-body">
                <pre className="bg-dark text-white p-3 rounded">
                  {pipeline.code}
                </pre>
              </div>
            </div>
          </div>
        ))}

        {/* 8. Summary */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingEight">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseEight"
            >
              ✅ Summary
            </button>
          </h2>
          <div
            id="collapseEight"
            className="accordion-collapse collapse"
            data-bs-parent="#jenkinsAccordion"
          >
            <div className="accordion-body">
              <ul className="list-group">
                <li className="list-group-item">
                  🛠 Jenkins installed with required plugins
                </li>
                <li className="list-group-item">
                  🔑 Credentials configured (Git, AWS, Docker, NuGet)
                </li>
                <li className="list-group-item">
                  🚀 Pipelines for .NET Core, Node.js, React, Next.js
                </li>
                <li className="list-group-item">
                  ⚡ Automates build, test & deployment
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
