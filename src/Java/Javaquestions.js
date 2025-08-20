import "bootstrap/dist/css/bootstrap.min.css";

export default function Javanetquestions() {
  return (
    <div className="container my-4">
      <h2 className="text-center text-primary mb-4">
        ☕ Java Interview Questions & Answers
      </h2>

      {/* Question Card Template */}
      <div className="accordion" id="javaFaq">
        {/* Q1 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="q1">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapse1"
              aria-expanded="true"
              aria-controls="collapse1"
            >
              1. What is Java?
            </button>
          </h2>
          <div
            id="collapse1"
            className="accordion-collapse collapse show"
            aria-labelledby="q1"
            data-bs-parent="#javaFaq"
          >
            <div className="accordion-body bg-light">
              <pre className="bg-dark text-light p-3 rounded">
                {`Java is a high-level, object-oriented, platform-independent programming language
developed by Sun Microsystems.
Example: Write once, run anywhere (WORA) – compiled bytecode runs on JVM.`}
              </pre>
            </div>
          </div>
        </div>

        {/* Q2 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="q2">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapse2"
              aria-expanded="false"
              aria-controls="collapse2"
            >
              2. What is JVM?
            </button>
          </h2>
          <div
            id="collapse2"
            className="accordion-collapse collapse"
            aria-labelledby="q2"
            data-bs-parent="#javaFaq"
          >
            <div className="accordion-body bg-light">
              <pre className="bg-dark text-light p-3 rounded">
                {`JVM (Java Virtual Machine) is responsible for running Java bytecode.
It provides platform independence by interpreting bytecode into machine code.
Example: javac compiles .java → .class files, JVM executes .class files.`}
              </pre>
            </div>
          </div>
        </div>

        {/* Q3 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="q3">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapse3"
              aria-expanded="false"
              aria-controls="collapse3"
            >
              3. What is JDK and JRE?
            </button>
          </h2>
          <div
            id="collapse3"
            className="accordion-collapse collapse"
            aria-labelledby="q3"
            data-bs-parent="#javaFaq"
          >
            <div className="accordion-body bg-light">
              <pre className="bg-dark text-light p-3 rounded">
                {`JDK (Java Development Kit) = JRE + compiler + tools (used for development).
JRE (Java Runtime Environment) = JVM + libraries (used for execution).
Example: Developers install JDK, end-users need JRE.`}
              </pre>
            </div>
          </div>
        </div>

        {/* Repeat same accordion-item for remaining questions */}
      </div>
    </div>
  );
}
