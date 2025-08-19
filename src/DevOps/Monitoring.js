import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Monitoring() {
  return (
    <div className="container my-4">
      <h2 className="text-center mb-4 fw-bold">
        📊 Monitoring & Logging Setup
      </h2>

      {/* Overview */}
      <div className="card shadow-sm mb-3">
        <div className="card-body">
          <h5 className="card-title">1. ✅ Overview</h5>
          <p className="card-text">
            Monitoring and logging are crucial for tracking application
            performance, detecting issues, and maintaining system health. Common
            tools include <b>Prometheus</b>, <b>Grafana</b>, <b>ELK Stack</b>,
            and cloud-native services like <b>AWS CloudWatch</b>,{" "}
            <b>Azure Monitor</b>, and <b>GCP Stackdriver</b>.
          </p>
        </div>
      </div>

      {/* Logging Setup */}
      <div className="accordion mb-3" id="accordionExample">
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
            >
              2. 🔹 Logging Setup (Node.js Example)
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body bg-light">
              <pre className="p-3 bg-dark text-light rounded">
                {`# Install winston for logging
npm install winston

# Create logger.js
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/app.log' })
  ]
});

module.exports = logger;

# Usage in app.js
const logger = require('./logger');

logger.info('Application started');
logger.error('An error occurred');`}
              </pre>
            </div>
          </div>
        </div>

        {/* Prometheus + Grafana */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingTwo">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
            >
              3. 🔹 Monitoring Setup with Prometheus & Grafana
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body bg-light">
              <pre className="p-3 bg-dark text-light rounded">
                {`# Step 1: Install Prometheus
# Download Prometheus from https://prometheus.io/download/

# Step 2: Configure Prometheus
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'node'
    static_configs:
      - targets: ['localhost:9090']

# Step 3: Start Prometheus
./prometheus --config.file=prometheus.yml

# Step 4: Install Grafana
# Download from https://grafana.com/

# Step 5: Add Prometheus as a Data Source in Grafana
# Step 6: Create dashboards to visualize metrics`}
              </pre>
            </div>
          </div>
        </div>

        {/* AWS CloudWatch */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingThree">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
            >
              4. 🔹 AWS CloudWatch Logging & Monitoring
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body bg-light">
              <pre className="p-3 bg-dark text-light rounded">
                {`# Step 1: Create a log group in CloudWatch
aws logs create-log-group --log-group-name MyAppLogs

# Step 2: Install CloudWatch Agent on EC2
sudo yum install amazon-cloudwatch-agent

# Step 3: Configure Agent
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-config-wizard

# Step 4: Start Agent
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-ctl -a start

# Step 5: View metrics & logs in AWS CloudWatch console`}
              </pre>
            </div>
          </div>
        </div>

        {/* ELK Stack */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingFour">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFour"
            >
              5. 🔹 ELK Stack Logging
            </button>
          </h2>
          <div
            id="collapseFour"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body bg-light">
              <pre className="p-3 bg-dark text-light rounded">
                {`# Step 1: Install Elasticsearch, Logstash, Kibana
# Step 2: Configure Logstash to read app logs
input {
  file {
    path => "/var/log/app/*.log"
    start_position => "beginning"
  }
}

output {
  elasticsearch {
    hosts => ["localhost:9200"]
    index => "app-logs-%{+YYYY.MM.dd}"
  }
}

# Step 3: Start Kibana and visualize logs`}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="card shadow-sm mt-4">
        <div className="card-body">
          <h5 className="card-title">✅ Summary</h5>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              📝 Logging captures application events and errors for analysis
            </li>
            <li className="list-group-item">
              📊 Monitoring tracks metrics and system performance
            </li>
            <li className="list-group-item">
              ⚙️ Prometheus + Grafana for metric monitoring
            </li>
            <li className="list-group-item">
              ☁️ AWS CloudWatch for cloud-native monitoring
            </li>
            <li className="list-group-item">
              📂 ELK Stack for centralized log management
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
