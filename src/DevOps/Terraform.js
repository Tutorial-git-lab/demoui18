import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Terraform() {
  return (
    <div className="container my-4">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">⚙️ Terraform Setup Guide</h2>
        <p className="text-muted">
          Step-by-step installation and setup for Windows & Linux
        </p>
      </div>

      {/* Step 1 */}
      <div className="card mb-3 shadow-sm">
        <div className="card-header bg-primary text-white fw-bold">
          1. ✅ Prerequisites
        </div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              Windows, Linux, or macOS machine
            </li>
            <li className="list-group-item">Administrator or sudo access</li>
            <li className="list-group-item">
              Basic knowledge of cloud provider credentials (AWS, Azure, GCP)
            </li>
          </ul>
        </div>
      </div>

      {/* Step 2 - Windows */}
      <div className="card mb-3 shadow-sm">
        <div className="card-header bg-dark text-white fw-bold">
          2. 🔹 Install Terraform (Windows)
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`# Download Terraform from official site:
https://www.terraform.io/downloads.html

# Extract the zip file and add terraform.exe to PATH
# Verify installation
terraform -v`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 3 - Linux */}
      <div className="card mb-3 shadow-sm">
        <div className="card-header bg-dark text-white fw-bold">
          3. 🔹 Install Terraform (Linux)
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`sudo apt update && sudo apt upgrade -y
wget https://releases.hashicorp.com/terraform/1.6.0/terraform_1.6.0_linux_amd64.zip
unzip terraform_1.6.0_linux_amd64.zip
sudo mv terraform /usr/local/bin/
terraform -v`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 4 - Configure */}
      <div className="card mb-3 shadow-sm">
        <div className="card-header bg-success text-white fw-bold">
          4. 🔹 Configure Terraform Project
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`mkdir my-terraform-project
cd my-terraform-project
nano main.tf

provider "aws" {
  region = "us-east-1"
}

resource "aws_instance" "my_ec2" {
  ami           = "ami-0c02fb55956c7d316"
  instance_type = "t2.micro"

  tags = {
    Name = "TerraformDemo"
  }
}`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 5 - 9 (shortened for readability) */}
      {[
        { step: 5, title: "Initialize Terraform", code: "terraform init" },
        {
          step: 6,
          title: "Validate Configuration",
          code: "terraform validate",
        },
        { step: 7, title: "Plan Deployment", code: "terraform plan" },
        {
          step: 8,
          title: "Apply Configuration",
          code: "terraform apply\n\n# Confirm with 'yes'",
        },
        {
          step: 9,
          title: "Destroy Resources",
          code: "terraform destroy\n\n# Confirm with 'yes'",
        },
      ].map((item, idx) => (
        <div key={idx} className="card mb-3 shadow-sm">
          <div className="card-header bg-info text-white fw-bold">
            {item.step}. 🔹 {item.title}
          </div>
          <div className="card-body">
            <pre className="bg-light p-3 rounded">
              <code>{item.code}</code>
            </pre>
          </div>
        </div>
      ))}

      {/* Summary */}
      <div className="card shadow-sm mb-5">
        <div className="card-header bg-warning fw-bold">✅ Summary</div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              ⚡ Terraform installed and verified
            </li>
            <li className="list-group-item">
              📁 Project folder and <code>main.tf</code> created
            </li>
            <li className="list-group-item">🔧 Resources deployed on cloud</li>
            <li className="list-group-item">
              ✅ Plan, Apply, and Destroy commands used
            </li>
            <li className="list-group-item">🌐 Ready for IaC automation</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
