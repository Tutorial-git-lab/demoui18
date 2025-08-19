import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Awsaccountsetup() {
  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">
        ☁️ <span className="text-primary">AWS Account Setup</span>
      </h2>

      {/* Step 1 */}
      <section className="mb-5">
        <h5 className="fw-bold">1. ✅ Create AWS Account</h5>
        <pre className="bg-light p-3 rounded shadow-sm">
          <code>
            {`1. Go to https://aws.amazon.com/
2. Click "Create an AWS Account"
3. Enter your email address, password, and account name
4. Provide contact information and payment method
5. Verify phone number via OTP
6. Select AWS Free Tier plan`}
          </code>
        </pre>
      </section>

      {/* Step 2 */}
      <section className="mb-5">
        <h5 className="fw-bold">2. 🔑 Configure IAM User</h5>
        <pre className="bg-light p-3 rounded shadow-sm">
          <code>
            {`1. Log in to AWS Management Console
2. Go to Services -> IAM -> Users
3. Click "Add users"
4. Enter username (e.g., admin)
5. Select "Programmatic access" and "AWS Management Console access"
6. Set permissions:
   - Attach existing policies directly
   - Use "AdministratorAccess" for full access (or customize)
7. Review and create user
8. Download CSV containing Access Key ID and Secret Access Key`}
          </code>
        </pre>
      </section>

      {/* Step 3 */}
      <section className="mb-5">
        <h5 className="fw-bold">
          3. 🔒 Enable MFA (Multi-Factor Authentication)
        </h5>
        <pre className="bg-light p-3 rounded shadow-sm">
          <code>
            {`1. Go to IAM -> Users -> Select your user
2. Click "Security credentials" tab
3. Click "Manage MFA"
4. Choose "Virtual MFA device" (e.g., Google Authenticator)
5. Scan QR code with authenticator app
6. Enter generated codes and activate`}
          </code>
        </pre>
      </section>

      {/* Step 4 */}
      <section className="mb-5">
        <h5 className="fw-bold">4. 🌐 Set Up AWS CLI</h5>
        <pre className="bg-light p-3 rounded shadow-sm">
          <code>
            {`1. Install AWS CLI: https://aws.amazon.com/cli/
   - Windows: msiexec installer
   - Mac: brew install awscli
   - Linux: package manager or bundled installer
2. Verify installation:
   aws --version
3. Configure CLI with IAM user credentials:
   aws configure
   - AWS Access Key ID: <from CSV>
   - AWS Secret Access Key: <from CSV>
   - Default region: us-east-1 (or preferred)
   - Default output format: json`}
          </code>
        </pre>
      </section>

      {/* Step 5 */}
      <section className="mb-5">
        <h5 className="fw-bold">5. 🛠 Test AWS CLI Setup</h5>
        <pre className="bg-light p-3 rounded shadow-sm">
          <code>
            {`# List S3 buckets
aws s3 ls

# Check IAM user info
aws iam get-user`}
          </code>
        </pre>
      </section>

      {/* Step 6 - Summary */}
      <section className="mb-5">
        <h5 className="fw-bold">6. ✅ Summary</h5>
        <ul className="list-group">
          <li className="list-group-item">
            ☁️ AWS account created with free tier
          </li>
          <li className="list-group-item">
            🔑 IAM user with admin access created
          </li>
          <li className="list-group-item">🔒 MFA enabled for security</li>
          <li className="list-group-item">
            🖥 AWS CLI installed and configured
          </li>
          <li className="list-group-item">
            🛠 Verified access using AWS CLI commands
          </li>
        </ul>
      </section>
    </div>
  );
}
