import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function BootstrapTutorial({ title, description, steps = [] }) {
  return (
    <div className="container py-4">
      {/* Header */}
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h4 fw-bold text-primary">{title}</h1>
        <p className="text-muted small">{description}</p>
      </header>

      {/* Steps */}
      {steps.length === 0 ? (
        <p className="text-muted">No steps available.</p>
      ) : (
        steps.map((step, index) => (
          <Section key={index} title={step.title} color={step.color}>
            {step.contentType === "code" ? (
              <CodeBlock>{step.content}</CodeBlock>
            ) : (
              <ul className="list-group list-group-flush small">
                {step.content.map((item, idx) => (
                  <li className="list-group-item" key={idx}>
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </Section>
        ))
      )}
    </div>
  );
}

/* Section Component with Bootstrap Card */
function Section({ title, color, children }) {
  return (
    <div className="card mb-4 shadow-sm">
      <div className={`card-header fw-bold ${color}`}>{title}</div>
      <div className="card-body">{children}</div>
    </div>
  );
}

/* Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light p-3 rounded border overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default BootstrapTutorial;
