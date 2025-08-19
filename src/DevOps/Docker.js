import "bootstrap/dist/css/bootstrap.min.css";

export default function Docker() {
  return (
    <div className="container py-5">
      <h2 className="mb-4 text-primary fw-bold">🐳 Docker Setup on Windows</h2>

      {/* Section 1 */}
      <section className="mb-4">
        <h5 className="fw-bold">1. ✅ System Requirements</h5>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Windows 10 64-bit: Pro, Enterprise, or Education (Build 15063 or
            later)
          </li>
          <li className="list-group-item">
            Enable <b>Hyper-V</b> and <b>Containers</b> Windows features
          </li>
          <li className="list-group-item">At least 4GB RAM</li>
          <li className="list-group-item">Administrative privileges</li>
        </ul>
      </section>

      {/* Section 2 */}
      <section className="mb-4">
        <h5 className="fw-bold">2. 🔹 Download Docker Desktop</h5>
        <pre className="bg-light p-3 rounded border">
          <code>
            {`# Go to official Docker website:
https://www.docker.com/products/docker-desktop

# Download Docker Desktop Installer for Windows`}
          </code>
        </pre>
      </section>

      {/* Section 3 */}
      <section className="mb-4">
        <h5 className="fw-bold">3. 🔹 Install Docker Desktop</h5>
        <pre className="bg-light p-3 rounded border">
          <code>
            {`# Run the downloaded installer
# Select options:
#  - Use WSL 2 instead of Hyper-V (recommended for Windows Home)
#  - Enable Hyper-V (if using Windows Pro)
# Complete the installation and restart PC if prompted`}
          </code>
        </pre>
      </section>

      {/* Section 4 */}
      <section className="mb-4">
        <h5 className="fw-bold">4. 🔹 Start Docker Desktop</h5>
        <pre className="bg-light p-3 rounded border">
          <code>
            {`# Launch Docker Desktop from Start Menu
# Wait until Docker icon shows "Running"`}
          </code>
        </pre>
      </section>

      {/* Section 5 */}
      <section className="mb-4">
        <h5 className="fw-bold">5. 🔹 Verify Installation</h5>
        <pre className="bg-light p-3 rounded border">
          <code>
            {`# Open PowerShell or Command Prompt
docker --version
# Example output: Docker version 24.0.0, build abcdefg

docker run hello-world
# Pulls test image and prints confirmation message`}
          </code>
        </pre>
      </section>

      {/* Section 6 */}
      <section className="mb-4">
        <h5 className="fw-bold">
          6. 🔹 Configure WSL 2 (Optional for Windows Home)
        </h5>
        <pre className="bg-light p-3 rounded border">
          <code>
            {`# Install WSL 2 if not installed
wsl --install

# Set default version
wsl --set-default-version 2

# Verify installed distributions
wsl --list --verbose`}
          </code>
        </pre>
      </section>

      {/* Section 7 */}
      <section className="mb-4">
        <h5 className="fw-bold">7. 🔹 Pull a Test Image</h5>
        <pre className="bg-light p-3 rounded border">
          <code>
            {`# Pull nginx image
docker pull nginx

# Run nginx container
docker run -d -p 8080:80 nginx

# Open browser and visit http://localhost:8080`}
          </code>
        </pre>
      </section>

      {/* Section 8 */}
      <section className="mb-4">
        <h5 className="fw-bold">8. ✅ Summary</h5>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            🐳 Docker Desktop installed on Windows
          </li>
          <li className="list-group-item">
            ✅ Verified with <code>hello-world</code> test container
          </li>
          <li className="list-group-item">🌐 Pulled and ran nginx container</li>
          <li className="list-group-item">
            ⚡ Ready for containerizing apps like React, Node.js, .NET Core
          </li>
        </ul>
      </section>

      {/* Footer Note */}
      <div className="alert alert-info mt-4">
        💡 Tip: Use Docker with WSL 2 for faster performance on Windows.
      </div>
    </div>
  );
}
