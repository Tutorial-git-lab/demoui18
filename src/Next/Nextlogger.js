import React from "react";
import { FaFileAlt, FaInfoCircle } from "react-icons/fa";

function Nextlogger() {
  return (
    <div
      style={{
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <div className="container">
        <div className="card shadow-lg border-0 rounded-4">
          <div className="card-body p-5">
            {/* Title */}
            <h1 className="text-primary fw-bold mb-4 text-center">
              <FaFileAlt className="me-2" />
              Next.js Logger
            </h1>

            {/* Intro */}
            <p className="text-muted text-center mb-5">
              Learn how to implement logging in your Next.js application using
              simple console logs or advanced logging libraries.
            </p>

            {/* Example Section */}
            <div className="mb-4">
              <h5 className="fw-bold text-secondary mb-3">
                <FaInfoCircle className="me-2" />
                Example Code
              </h5>
              <pre className="bg-light p-3 rounded border">
                {`// logger.js
export const logger = (message, type = "info") => {
  switch (type) {
    case "info":
      console.info("[INFO]:", message);
      break;
    case "warn":
      console.warn("[WARN]:", message);
      break;
    case "error":
      console.error("[ERROR]:", message);
      break;
    default:
      console.log("[LOG]:", message);
  }
};`}
              </pre>
            </div>

            {/* Usage Section */}
            <div className="mb-4">
              <h5 className="fw-bold text-secondary mb-3">Usage in Next.js</h5>
              <pre className="bg-light p-3 rounded border">
                {`import { logger } from "./logger";

export default function Home() {
  logger("Page loaded", "info");
  logger("Something might be wrong", "warn");
  logger("Critical error occurred!", "error");

  return <h1>Welcome to Next.js with Logger</h1>;
}`}
              </pre>
            </div>

            {/* Note */}
            <div className="alert alert-info mt-4">
              <strong>Tip:</strong> For production, consider libraries like{" "}
              <code>winston</code> or <code>pino</code> for structured logging.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Nextlogger;
