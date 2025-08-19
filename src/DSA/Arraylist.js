import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Arraylist() {
  return (
    <div className="container my-4">
      <h1 className="text-center fw-bold mb-4 text-success">
        ArrayList in C# (DSA)
      </h1>

      {/* Introduction */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-success">1. Introduction</h2>
          <p className="text-muted">
            ArrayList is a non-generic collection in C# that can store objects
            of any type. It automatically resizes as elements are added or
            removed.
          </p>
        </div>
      </div>

      {/* Characteristics */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-success">2. Characteristics</h2>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              Stores elements as objects (non-generic).
            </li>
            <li className="list-group-item">Dynamic resizing.</li>
            <li className="list-group-item">
              Supports indexing and iteration.
            </li>
            <li className="list-group-item">
              Part of <strong>System.Collections</strong> namespace.
            </li>
          </ul>
        </div>
      </div>

      {/* Common Operations */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-success">3. Common Operations</h2>
          <ul className="list-group list-group-numbered">
            <li className="list-group-item">Add elements</li>
            <li className="list-group-item">Remove elements</li>
            <li className="list-group-item">Insert at index</li>
            <li className="list-group-item">Access by index</li>
            <li className="list-group-item">Search elements</li>
            <li className="list-group-item">Sort elements</li>
          </ul>
        </div>
      </div>

      {/* Practical Example */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-success">4. Practical Hands-on Example</h2>
          <pre className="bg-dark text-light p-3 rounded">
            {`using System;
using System.Collections;

class Program {
    static void Main() {
        // Create ArrayList
        ArrayList list = new ArrayList();

        // Add elements
        list.Add(10);
        list.Add("Hello");
        list.Add(30.5);

        // Insert element at index 1
        list.Insert(1, "World");

        // Traversal
        Console.WriteLine("ArrayList Elements:");
        foreach(var item in list) {
            Console.WriteLine(item);
        }

        // Access element by index
        Console.WriteLine("Element at index 2: " + list[2]);

        // Remove element
        list.Remove("Hello");

        // Remove at index
        list.RemoveAt(0);

        // Search for element
        bool contains = list.Contains("World");
        Console.WriteLine("Contains 'World': " + contains);

        // Count of elements
        Console.WriteLine("Total elements: " + list.Count);
    }
}`}
          </pre>
        </div>
      </div>

      {/* Tips & Best Practices */}
      <div className="card shadow-sm mb-5">
        <div className="card-body">
          <h2 className="h5 text-success">5. Tips & Best Practices</h2>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              ArrayList stores objects, so boxing/unboxing may affect
              performance for value types.
            </li>
            <li className="list-group-item">
              For type safety and better performance, consider using{" "}
              <strong>List&lt;T&gt;</strong>.
            </li>
            <li className="list-group-item">
              Use ArrayList when you need dynamic sizing without knowing the
              type in advance.
            </li>
            <li className="list-group-item">
              Use built-in methods like <code>Sort()</code>,{" "}
              <code>Reverse()</code>, and <code>Contains()</code> for common
              operations.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Arraylist;
