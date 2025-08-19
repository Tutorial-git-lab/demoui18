import "bootstrap/dist/css/bootstrap.min.css";

export default function Awsthreebucket() {
  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">
        📦 <span className="text-primary">AWS S3 Bucket Setup</span>
      </h2>

      {/* Section 1 */}
      <div className="card shadow-sm mb-3">
        <div className="card-header fw-bold">1. ✅ What is S3?</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`Amazon S3 (Simple Storage Service) is a scalable object storage service
for storing and retrieving any amount of data from anywhere.`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 2 */}
      <div className="card shadow-sm mb-3">
        <div className="card-header fw-bold">2. 🔹 Create an S3 Bucket</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Log in to AWS Management Console
2. Go to Services -> S3
3. Click "Create bucket"
4. Enter a unique Bucket name (e.g., my-app-bucket)
5. Select AWS Region (closest to your users)
6. Click "Next"`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 3 */}
      <div className="card shadow-sm mb-3">
        <div className="card-header fw-bold">3. ⚙ Configure Bucket Options</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Versioning: Enable to keep multiple versions of an object (optional)
2. Tags: Add key-value pairs if needed
3. Default encryption: Enable to encrypt data automatically
4. Click "Next"`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 4 */}
      <div className="card shadow-sm mb-3">
        <div className="card-header fw-bold">4. 🔒 Set Permissions</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Block all public access: Recommended for private data
2. You can customize access via IAM policies or bucket policies
3. Click "Next"`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 5 */}
      <div className="card shadow-sm mb-3">
        <div className="card-header fw-bold">5. ✅ Review and Create</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Review bucket configuration
2. Click "Create bucket"
3. Bucket is now ready for storing objects`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 6 */}
      <div className="card shadow-sm mb-3">
        <div className="card-header fw-bold">6. 🌐 Upload Objects</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Go to the bucket -> Click "Upload"
2. Add files or folders
3. Set permissions (optional)
4. Click "Upload"`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 7 */}
      <div className="card shadow-sm mb-3">
        <div className="card-header fw-bold">7. 🔑 Access Bucket Objects</div>
        <div className="card-body">
          <pre className="bg-light p-3 rounded">
            <code>
              {`1. Click on an object
2. You can copy Object URL for direct access
3. Use SDKs or CLI to programmatically upload/download files
4. Example CLI command:
   aws s3 cp file.txt s3://my-app-bucket/`}
            </code>
          </pre>
        </div>
      </div>

      {/* Section 8 */}
      <div className="card shadow-sm mb-4">
        <div className="card-header fw-bold">8. ✅ Summary</div>
        <div className="card-body">
          <ul className="list-group">
            <li className="list-group-item">
              📦 S3 is object storage for files, images, backups, and static
              content
            </li>
            <li className="list-group-item">
              🔒 Configure permissions to control access
            </li>
            <li className="list-group-item">
              🌐 Upload objects via Console, SDK, or CLI
            </li>
            <li className="list-group-item">
              🛠 Enable versioning, encryption, and tags for better management
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
