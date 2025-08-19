import { FaQuestionCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

function Reactquestions() {
  const questions = [
    {
      q: "What is React and why is it used?",
      a: "React is a JavaScript library for building reusable UI components and managing state efficiently.",
      code: `import React from 'react';

function HelloWorld() {
  return <h1>Hello, World!</h1>;
}

export default HelloWorld;`,
    },
    {
      q: "What is Next.js and why is it used?",
      a: "Next.js is a React framework that supports server-side rendering (SSR), static site generation (SSG), and API routes for better performance and SEO.",
      code: `// pages/index.js
export default function Home() {
  return <h1>Welcome to Next.js!</h1>;
}`,
    },
    {
      q: "What is the difference between CSR and SSR?",
      a: "CSR renders pages on the client (browser), while SSR renders on the server and sends fully populated HTML to the client.",
    },
    {
      q: "What are React Hooks?",
      a: "Hooks are functions to use state and lifecycle features in functional components.",
      code: `import React, { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(count);
  }, [count]);

  return <button onClick={() => setCount(count + 1)}>Increment</button>;
}`,
    },
    {
      q: "Difference between useEffect and useLayoutEffect?",
      a: "useEffect runs after painting, useLayoutEffect runs synchronously after DOM updates but before painting.",
    },
    // Add remaining questions in the same format
  ];

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h1 className="text-primary fw-bold text-center mb-5">
          React Interview Q&A
        </h1>

        {questions.map((item, index) => (
          <div key={index} className="card mb-4 shadow-sm">
            <div className="card-header d-flex align-items-center">
              <FaQuestionCircle className="me-2 text-primary" />
              <strong>
                Q{index + 1}: {item.q}
              </strong>
            </div>
            <div className="card-body">
              <p>{item.a}</p>
              {item.code && (
                <pre className="bg-light p-3 rounded overflow-auto">
                  <code>{item.code}</code>
                </pre>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reactquestions;
