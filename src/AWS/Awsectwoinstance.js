import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Awsectwoinstance() {
  return (
    <div className="container py-4">
      <h2 className="text-center mb-4 text-primary fw-bold">
        🖥️ AWS EC2 Instance Setup
      </h2>

      {/* Step 1 */}
      <div className="card mb-3 shadow-sm border-0">
        <div className="card-header bg-primary text-white fw-bold">
          1. ✅ What is EC2?
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`EC2 (Elastic Compute Cloud) provides scalable virtual servers (instances)
in the cloud. You can launch, configure, and manage these servers as needed.`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 2 */}
      <div className="card mb-3 shadow-sm border-0">
        <div className="card-header bg-success text-white fw-bold">
          2. 🔹 Launch an EC2 Instance
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Log in to AWS Management Console
2. Go to Services -> EC2 -> Instances
3. Click "Launch instances"
4. Choose Amazon Machine Image (AMI):
   - e.g., Amazon Linux 2023, Ubuntu 22.04 LTS
5. Choose Instance Type:
   - e.g., t2.micro (eligible for free tier)
6. Click "Next: Configure Instance Details"`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 3 */}
      <div className="card mb-3 shadow-sm border-0">
        <div className="card-header bg-info text-white fw-bold">
          3. ⚙ Configure Instance
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Number of instances: 1
2. Network: Select VPC
3. Subnet: Select subnet
4. Leave other options as default
5. Click "Next: Add Storage"`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 4 */}
      <div className="card mb-3 shadow-sm border-0">
        <div className="card-header bg-warning text-dark fw-bold">
          4. 💾 Add Storage
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Root volume: Default 8 GB (can increase if needed)
2. Volume type: General Purpose SSD (gp3)
3. Click "Next: Add Tags"`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 5 */}
      <div className="card mb-3 shadow-sm border-0">
        <div className="card-header bg-secondary text-white fw-bold">
          5. 🏷 Add Tags
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Key: Name
2. Value: MyEC2Instance
3. Click "Next: Configure Security Group"`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 6 */}
      <div className="card mb-3 shadow-sm border-0">
        <div className="card-header bg-danger text-white fw-bold">
          6. 🔒 Configure Security Group
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Create a new security group
2. Add rule:
   - Type: SSH
   - Protocol: TCP
   - Port Range: 22
   - Source: My IP
3. Optional: Add HTTP (80) or HTTPS (443) for web access
4. Click "Review and Launch"`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 7 */}
      <div className="card mb-3 shadow-sm border-0">
        <div className="card-header bg-dark text-white fw-bold">
          7. 🔑 Launch Instance
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Click "Launch"
2. Select an existing key pair or create a new key pair
   - Download .pem file for SSH access
3. Acknowledge that you have access to the key
4. Click "Launch Instances"`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 8 */}
      <div className="card mb-3 shadow-sm border-0">
        <div className="card-header bg-primary text-white fw-bold">
          8. 🌐 Connect to EC2 Instance
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Go to EC2 -> Instances -> Select your instance
2. Click "Connect"
3. SSH via terminal:
   chmod 400 my-key.pem
   ssh -i "my-key.pem" ec2-user@<Public-IP>
4. You are now connected to your EC2 instance`}
            </code>
          </pre>
        </div>
      </div>

      {/* Summary */}
      <div className="card mb-3 shadow-sm border-0">
        <div className="card-header bg-success text-white fw-bold">
          9. ✅ Summary
        </div>
        <div className="card-body">
          <ul className="list-group">
            <li className="list-group-item">
              🖥️ Launch virtual servers in AWS cloud
            </li>
            <li className="list-group-item">
              💾 Configure storage, network, and security
            </li>
            <li className="list-group-item">
              🔑 Use key pair for secure SSH access
            </li>
            <li className="list-group-item">
              🌐 Connect and manage via terminal
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
