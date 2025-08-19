import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Devopsquestions() {
  const faqs = [
    {
      q: "What is DevOps?",
      a: `DevOps is a combination of Development and Operations aimed at collaboration, automation, and continuous delivery.
Example: Using CI/CD pipelines to automatically build, test, and deploy code.`,
    },
    {
      q: "Key benefits of DevOps?",
      a: `- Faster delivery of features
- Improved collaboration
- Reduced failure rate of deployments
- Continuous feedback
Example: Web app release cycle reduced from 2 weeks to 2 days using CI/CD pipelines.`,
    },
    {
      q: "What is Continuous Integration (CI)?",
      a: `CI is the process where developers merge code frequently into a shared repository and automated builds/tests are run.
Example: Jenkins pipeline triggers on every Git push to build and test code automatically.`,
    },
    {
      q: "What is Continuous Delivery (CD)?",
      a: `CD ensures that code is always deployable and can be automatically deployed to production.
Example: After CI, the build artifact is deployed automatically to staging or production using Jenkins.`,
    },
    {
      q: "What is Continuous Deployment?",
      a: `Every successful change is automatically deployed to production without manual intervention.
Example: Microservices deployed to Kubernetes automatically after passing tests.`,
    },
    {
      q: "What is Infrastructure as Code (IaC)?",
      a: `IaC allows managing infrastructure using code, making it version-controlled, repeatable, and automated.
Example: AWS EC2 instances provisioned using Terraform scripts.`,
    },
    {
      q: "DevOps tools?",
      a: `- Version Control: Git, GitHub
- CI/CD: Jenkins, GitHub Actions
- Config Management: Ansible, Puppet
- Containerization: Docker
- Orchestration: Kubernetes
- Monitoring: Prometheus, Grafana
- Cloud Platforms: AWS, Azure, GCP`,
    },
    // 👉 You can keep adding more Q&A here (till 31 like in your code)
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">
        📘 DevOps Interview Questions & Answers
      </h2>

      <div className="accordion" id="devopsFaq">
        {faqs.map((item, index) => (
          <div className="accordion-item" key={index}>
            <h2 className="accordion-header" id={`heading${index}`}>
              <button
                className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${index}`}
                aria-expanded={index === 0 ? "true" : "false"}
                aria-controls={`collapse${index}`}
              >
                {index + 1}. {item.q}
              </button>
            </h2>
            <div
              id={`collapse${index}`}
              className={`accordion-collapse collapse ${
                index === 0 ? "show" : ""
              }`}
              aria-labelledby={`heading${index}`}
              data-bs-parent="#devopsFaq"
            >
              <div className="accordion-body">
                <pre className="bg-light p-3 rounded">
                  <code>{item.a}</code>
                </pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
