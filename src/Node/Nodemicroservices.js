import "bootstrap/dist/css/bootstrap.min.css";

function Nodemicroservices() {
  return (
    <div className="container py-5">
      {/* Header */}
      <header className="border-bottom pb-3 mb-4">
        <h1 className="fw-bold text-success">
          Microservices in Node.js using Express Gateway
        </h1>
        <p className="text-muted small">
          Implement <strong>Microservices architecture</strong> with{" "}
          <strong>API Gateway</strong> in Node.js projects.
        </p>
      </header>

      {/* Overview */}
      <Section title="Overview" color="text-success">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Each service runs independently on different ports.
          </li>
          <li className="list-group-item">
            API Gateway acts as a single entry point for routing.
          </li>
          <li className="list-group-item">
            Services can communicate via REST or messaging (Kafka, RabbitMQ).
          </li>
        </ul>
      </Section>

      {/* Solution Structure */}
      <Section title="Solution Structure" color="text-warning">
        <CodeBlock>
          {`Solution
│
├─ services
│   ├─ user-service
│   │    └─ index.js
│   └─ product-service
│        └─ index.js
│
└─ api-gateway
    └─ index.js`}
        </CodeBlock>
      </Section>

      {/* Install Required Libraries */}
      <Section title="Install Required Libraries" color="text-primary">
        <CodeBlock>
          {`npm init -y

// Install Express for services
npm install express

// Install Express Gateway (for API Gateway)
npm install -g express-gateway`}
        </CodeBlock>
      </Section>

      {/* User Service */}
      <Section title="User Service (index.js)" color="text-purple">
        <CodeBlock>
          {`const express = require('express');
const app = express();
const PORT = 5001;

app.get('/api/users', (req, res) => {
  res.json(["User1", "User2"]);
});

app.listen(PORT, () => console.log(\`User Service running on port \${PORT}\`));`}
        </CodeBlock>
      </Section>

      {/* Product Service */}
      <Section title="Product Service (index.js)" color="text-info">
        <CodeBlock>
          {`const express = require('express');
const app = express();
const PORT = 5002;

app.get('/api/products', (req, res) => {
  res.json(["Product1", "Product2"]);
});

app.listen(PORT, () => console.log(\`Product Service running on port \${PORT}\`));`}
        </CodeBlock>
      </Section>

      {/* API Gateway */}
      <Section title="API Gateway (index.js)" color="text-danger">
        <CodeBlock>
          {`const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

app.use('/users', createProxyMiddleware({ target: 'http://localhost:7070', changeOrigin: true }));
app.use('/products', createProxyMiddleware({ target: 'http://localhost:7071', changeOrigin: true }));

app.listen(3000, () => {
  console.log('API Gateway running on port 3000');
});`}
        </CodeBlock>
      </Section>

      {/* Summary */}
      <Section title="Summary" color="text-success">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Each microservice runs independently with its own logic and
            database.
          </li>
          <li className="list-group-item">
            API Gateway proxies requests to the right service.
          </li>
          <li className="list-group-item">
            Scaling is easier as each service can be deployed separately.
          </li>
          <li className="list-group-item">
            Supports middleware for logging, authentication, rate limiting.
          </li>
        </ul>
      </Section>
    </div>
  );
}

function Section({ title, color, children }) {
  return (
    <section className="mb-4">
      <h5 className={`fw-bold mb-3 ${color}`}>{title}</h5>
      {children}
    </section>
  );
}

function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border border-secondary small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Nodemicroservices;
