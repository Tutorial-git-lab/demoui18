import "bootstrap/dist/css/bootstrap.min.css";

function Nodelogger() {
  return (
    <div className="container py-4">
      {/* Header */}
      <div className="text-center mb-4 border-bottom pb-3">
        <h1 className="text-primary fw-bold">Logging in Node.js API</h1>
        <p className="text-muted small">
          Implement logging in a <b>Node.js (Express)</b> API using Winston
          logger, log levels, and external log providers.
        </p>
      </div>

      {/* Overview */}
      <Section title="Overview" color="text-primary">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Use <b>Winston</b> logger for structured logging in Node.js.
          </li>
          <li className="list-group-item">
            Supports multiple log levels: error, warn, info, http, verbose,
            debug, silly.
          </li>
          <li className="list-group-item">
            Logs can be written to console, files, or centralized logging
            systems.
          </li>
        </ul>
      </Section>

      {/* Install Winston */}
      <Section title="Install Winston" color="text-success">
        <CodeBlock>{`npm install winston`}</CodeBlock>
      </Section>

      {/* Logger Configuration */}
      <Section title="Logger Configuration (logger.js)" color="text-warning">
        <CodeBlock>
          {`const { createLogger, transports, format } = require("winston");

const logger = createLogger({
  level: "info",
  format: format.combine(
    format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    format.printf(({ timestamp, level, message }) => {
      return \`[\${timestamp}] \${level.toUpperCase()}: \${message}\`;
    })
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: "logs/error.log", level: "error" }),
    new transports.File({ filename: "logs/combined.log" })
  ]
});

module.exports = logger;`}
        </CodeBlock>
      </Section>

      {/* Use Logger in Express */}
      <Section title="Use Logger in Express API" color="text-danger">
        <CodeBlock>
          {`const express = require("express");
const logger = require("./logger");

const app = express();

app.get("/students", (req, res) => {
  logger.info("Fetching all students");
  try {
    const students = ["Student1", "Student2"];
    logger.debug("Students fetched successfully");
    res.json(students);
  } catch (err) {
    logger.error("Error fetching students: " + err.message);
    res.status(500).send("Internal server error");
  }
});

app.listen(3000, () => logger.info("Server running on port 3000"));`}
        </CodeBlock>
      </Section>

      {/* Logging Levels */}
      <Section title="Logging Levels in Winston" color="text-info">
        <CodeBlock>
          {`logger.error("Error message");
logger.warn("Warning message");
logger.info("Information message");
logger.http("HTTP request log");
logger.verbose("Verbose message");
logger.debug("Debugging details");
logger.silly("Silly log message");`}
        </CodeBlock>
      </Section>

      {/* External Logging Providers */}
      <Section title="External Logging Providers" color="text-secondary">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <b>Log files</b> with Winston transports.
          </li>
          <li className="list-group-item">
            <b>Centralized logging</b> using ELK stack (Elasticsearch, Logstash,
            Kibana).
          </li>
          <li className="list-group-item">
            <b>Cloud logging</b> like AWS CloudWatch, Azure Monitor, or Google
            Cloud Logging.
          </li>
        </ul>
      </Section>

      {/* Summary */}
      <Section title="Summary" color="text-dark">
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Winston is the most popular logger for Node.js applications.
          </li>
          <li className="list-group-item">
            Provides structured logs with timestamps and multiple output
            options.
          </li>
          <li className="list-group-item">
            Supports file logging, console logging, and external log providers.
          </li>
        </ul>
      </Section>
    </div>
  );
}

function Section({ title, color, children }) {
  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-header">
        <h5 className={`mb-0 fw-bold ${color}`}>{title}</h5>
      </div>
      <div className="card-body">{children}</div>
    </div>
  );
}

function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border text-dark small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Nodelogger;
