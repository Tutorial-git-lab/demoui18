import "bootstrap/dist/css/bootstrap.min.css";

export default function Nodequestions() {
  return (
    <div className="container my-4">
      <h2 className="text-center mb-4 text-primary fw-bold">
        📘 Node.js Interview Questions & Answers
      </h2>

      {/* Question 1 */}
      <div className="card mb-3 shadow-sm border-primary">
        <div className="card-body">
          <h5 className="card-title fw-bold">1. What is Node.js?</h5>
          <pre className="bg-light p-3 rounded">
            <code>
              {`Node.js is a runtime environment built on Chrome's V8 JavaScript engine.
It allows JavaScript to run outside the browser.
Example: Build server-side apps using JavaScript with Node.js.`}
            </code>
          </pre>
        </div>
      </div>

      {/* Question 2 */}
      <div className="card mb-3 shadow-sm border-success">
        <div className="card-body">
          <h5 className="card-title fw-bold">
            2. What is the difference between Node.js and JavaScript?
          </h5>
          <pre className="bg-light p-3 rounded">
            <code>
              {`JavaScript: A programming language that runs in browsers.
Node.js: A runtime environment for executing JavaScript outside browsers.
Example: Node.js lets you build REST APIs and backend systems.`}
            </code>
          </pre>
        </div>
      </div>

      {/* Question 3 */}
      <div className="card mb-3 shadow-sm border-warning">
        <div className="card-body">
          <h5 className="card-title fw-bold">3. What is NPM in Node.js?</h5>
          <pre className="bg-light p-3 rounded">
            <code>
              {`NPM (Node Package Manager) is a package manager for Node.js.
It helps install, share, and manage dependencies.
Example: npm install express`}
            </code>
          </pre>
        </div>
      </div>

      {/* Question 4 */}
      <div className="card mb-3 shadow-sm border-danger">
        <div className="card-body">
          <h5 className="card-title fw-bold">
            4. What is Event-driven architecture in Node.js?
          </h5>
          <pre className="bg-light p-3 rounded">
            <code>
              {`Node.js uses an event-driven, non-blocking I/O model.
It listens for events and executes callbacks asynchronously.
Example: An HTTP server responds to requests using 'request' events.`}
            </code>
          </pre>
        </div>
      </div>

      {/* Question 5 */}
      <div className="card mb-3 shadow-sm border-info">
        <div className="card-body">
          <h5 className="card-title fw-bold">
            5. What is the difference between synchronous and asynchronous
            programming?
          </h5>
          <pre className="bg-light p-3 rounded">
            <code>
              {`Synchronous: Tasks execute one after another, blocking execution.
Asynchronous: Tasks run without blocking, using callbacks, promises, or async/await.
Example: fs.readFileSync() is sync, fs.readFile() is async.`}
            </code>
          </pre>
        </div>
      </div>

      {/* Continue the same pattern for Questions 6 - 10 */}
      {/* Just copy-paste and change question/answer content */}
    </div>
  );
}
