import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Awsiam() {
  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">
        🔐 AWS IAM (Identity and Access Management)
      </h2>

      {/* Section 1 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header fw-bold">1. ✅ What is IAM?</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`IAM (Identity and Access Management) allows you to securely manage access
to AWS services and resources for your users.`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 2 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header fw-bold">2. 🔹 Create IAM Users</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Log in to AWS Management Console
2. Go to Services -> IAM -> Users
3. Click "Add Users"
4. Enter username (e.g., developer)
5. Select access type:
   - Programmatic access (CLI, SDK)
   - AWS Management Console access (web)
6. Set a password for console access (optional)
7. Click Next`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 3 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header fw-bold">3. 🛡 Set Permissions</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Choose "Attach existing policies directly"
2. For admin access, select "AdministratorAccess"
3. For limited access, select relevant managed policies
4. Review and create user
5. Download CSV with Access Key ID and Secret Access Key`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 4 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header fw-bold">
          4. 🔄 Create IAM Groups (Optional)
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Go to IAM -> Groups
2. Click "Create Group"
3. Enter group name (e.g., DevTeam)
4. Attach policies to the group
5. Add IAM users to the group`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 5 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header fw-bold">5. 🔒 Enable MFA for Users</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Go to IAM -> Users -> Select a user
2. Click "Security credentials" tab
3. Click "Manage MFA"
4. Choose "Virtual MFA device" (e.g., Google Authenticator)
5. Scan QR code with authenticator app
6. Enter codes and activate`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 6 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header fw-bold">6. 📄 Create IAM Roles</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Go to IAM -> Roles
2. Click "Create role"
3. Select trusted entity:
   - AWS service
   - Another AWS account
   - Web identity
4. Attach required policies
5. Give role a name (e.g., LambdaExecutionRole)
6. Create role`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 7 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header fw-bold">7. 🔑 IAM Policies</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`- AWS provides managed policies (predefined)
- You can create custom policies for fine-grained access
- Policies use JSON to define:
  - Actions (what can be done)
  - Resources (on which services)
  - Effect (Allow or Deny)`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 8 */}
      <div className="card shadow-sm mb-5">
        <div className="card-header fw-bold">8. ✅ Summary</div>
        <div className="card-body">
          <ul className="list-group">
            <li className="list-group-item">
              🔐 IAM manages users, groups, roles, and permissions
            </li>
            <li className="list-group-item">
              🛡 Attach policies for access control
            </li>
            <li className="list-group-item">🔑 Secure accounts using MFA</li>
            <li className="list-group-item">
              📄 Roles allow services to access resources securely
            </li>
            <li className="list-group-item">
              ⚡ Fine-grained access control with custom policies
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
