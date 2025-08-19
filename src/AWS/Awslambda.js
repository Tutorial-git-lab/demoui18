import "bootstrap/dist/css/bootstrap.min.css";

export default function Awslambda() {
  return (
    <div className="container py-4">
      <h2 className="text-center mb-4 text-primary fw-bold">
        ⚡ AWS Lambda Function Setup
      </h2>

      {/* Section 1 */}
      <section className="mb-4">
        <h5 className="fw-bold text-success">1. ✅ What is Lambda?</h5>
        <div className="card shadow-sm">
          <div className="card-body bg-light">
            <pre className="mb-0">
              <code>
                {`AWS Lambda is a serverless compute service that lets you run code without provisioning
or managing servers. You pay only for the compute time you consume.`}
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="mb-4">
        <h5 className="fw-bold text-info">2. 🔹 Create a Lambda Function</h5>
        <div className="card shadow-sm">
          <div className="card-body bg-light">
            <pre className="mb-0">
              <code>
                {`1. Log in to AWS Management Console
2. Go to Services -> Lambda
3. Click "Create function"
4. Choose "Author from scratch"
5. Function name: myLambdaFunction
6. Runtime: Node.js, Python, or your preferred runtime
7. Click "Create function"`}
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="mb-4">
        <h5 className="fw-bold text-warning">3. ⚙ Configure Function</h5>
        <div className="card shadow-sm">
          <div className="card-body bg-light">
            <pre className="mb-0">
              <code>
                {`1. Function code: Write code inline or upload a ZIP file
2. Handler: entry point of your function (e.g., index.handler)
3. Memory: Set appropriate memory allocation
4. Timeout: Set maximum execution time (default 3 sec)`}
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Section 4 */}
      <section className="mb-4">
        <h5 className="fw-bold text-danger">4. 🔒 Set Permissions</h5>
        <div className="card shadow-sm">
          <div className="card-body bg-light">
            <pre className="mb-0">
              <code>
                {`1. Lambda executes with an IAM role
2. Choose "Create a new role with basic Lambda permissions" or select an existing role
3. Add policies if your Lambda needs access to S3, DynamoDB, or other services`}
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Section 5 */}
      <section className="mb-4">
        <h5 className="fw-bold text-primary">5. 🌐 Test Lambda Function</h5>
        <div className="card shadow-sm">
          <div className="card-body bg-light">
            <pre className="mb-0">
              <code>
                {`1. Click "Test"
2. Configure a test event (can use the default Hello World)
3. Click "Test" again
4. Check logs and output in the console`}
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Section 6 */}
      <section className="mb-4">
        <h5 className="fw-bold text-secondary">6. 📤 Trigger Lambda</h5>
        <div className="card shadow-sm">
          <div className="card-body bg-light">
            <pre className="mb-0">
              <code>
                {`1. Go to "Function overview" -> Add trigger
2. Select service (API Gateway, S3, CloudWatch Events, etc.)
3. Configure trigger and save
4. Lambda executes automatically when the event occurs`}
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Summary */}
      <section>
        <h5 className="fw-bold text-success">7. ✅ Summary</h5>
        <div className="card shadow-sm">
          <div className="card-body">
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                ⚡ Lambda is serverless, pay-per-use function execution
              </li>
              <li className="list-group-item">
                🔒 Permissions are controlled via IAM roles
              </li>
              <li className="list-group-item">
                🌐 Can be triggered by events like API Gateway, S3, DynamoDB
              </li>
              <li className="list-group-item">
                🛠 Supports multiple runtimes and environment configuration
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
