import "bootstrap/dist/css/bootstrap.min.css";

export default function Github() {
  return (
    <div className="container py-4">
      <h2 className="text-primary mb-4">🐙 GitHub Setup</h2>

      {/* Step 1 */}
      <div className="card mb-3 shadow-sm">
        <div className="card-header fw-bold">1. ✅ Create a GitHub Account</div>
        <div className="card-body">
          <p>
            Go to{" "}
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              https://github.com/
            </a>{" "}
            and create a free account using your email.
          </p>
        </div>
      </div>

      {/* Step 2 */}
      <div className="card mb-3 shadow-sm">
        <div className="card-header fw-bold">2. 🔹 Install Git</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`# For Windows
https://git-scm.com/download/win

# For macOS
brew install git

# For Linux (Debian/Ubuntu)
sudo apt-get update
sudo apt-get install git`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 3 */}
      <div className="card mb-3 shadow-sm">
        <div className="card-header fw-bold">3. 🔹 Configure Git</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`# Set your username
git config --global user.name "Your Name"

# Set your email
git config --global user.email "youremail@example.com"

# Check configuration
git config --list`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 4 */}
      <div className="card mb-3 shadow-sm">
        <div className="card-header fw-bold">4. 🔹 Create a Repository</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`# Go to GitHub -> New Repository
# Enter repository name, description, and choose visibility (Public/Private)
# Click 'Create Repository'`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 5 */}
      <div className="card mb-3 shadow-sm">
        <div className="card-header fw-bold">
          5. 🔹 Clone Repository Locally
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`# Clone using HTTPS
git clone https://github.com/username/repository.git

# Or clone using SSH
git clone git@github.com:username/repository.git

# Navigate to repository folder
cd repository`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 6 */}
      <div className="card mb-3 shadow-sm">
        <div className="card-header fw-bold">
          6. 🔹 Add, Commit & Push Changes
        </div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`# Check status of files
git status

# Add files to staging
git add .

# Commit changes
git commit -m "Initial commit"

# Push changes to GitHub
git push origin main`}
            </code>
          </pre>
        </div>
      </div>

      {/* Step 7 */}
      <div className="card mb-3 shadow-sm">
        <div className="card-header fw-bold">7. 🔹 Pull Latest Changes</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`# Pull latest changes from remote repository
git pull origin main`}
            </code>
          </pre>
        </div>
      </div>

      {/* Summary */}
      <div className="alert alert-success mt-4">
        <h5 className="fw-bold">✅ Summary</h5>
        <ul className="mb-0">
          <li>📝 GitHub account setup and repository creation</li>
          <li>⚙️ Git installation and configuration</li>
          <li>💾 Clone, add, commit, push, and pull changes</li>
          <li>🔐 HTTPS or SSH for repository access</li>
        </ul>
      </div>
    </div>
  );
}
