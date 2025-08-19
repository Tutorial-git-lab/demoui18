import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function List() {
  return (
    <div className="container my-5">
      {/* Page Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">
          List&lt;T&gt; CRUD Operations in C# (DSA)
        </h1>
        <p className="text-muted">
          A complete guide with examples and best practices
        </p>
      </div>

      {/* Introduction */}
      <section className="mb-4">
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <h2 className="h4 text-primary">1. Introduction</h2>
            <p className="mt-2">
              <strong>List&lt;T&gt;</strong> is a generic collection in C# that
              stores elements of a specific type. It provides dynamic resizing,
              indexing, and many built-in methods for CRUD operations.
            </p>
          </div>
        </div>
      </section>

      {/* CRUD Operations */}
      <section className="mb-4">
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <h2 className="h4 text-success">2. CRUD Operations</h2>
            <ul className="list-group list-group-flush mt-2">
              <li className="list-group-item">
                <strong>Create/Add:</strong> Add elements using{" "}
                <code>Add()</code> or <code>Insert()</code>.
              </li>
              <li className="list-group-item">
                <strong>Read:</strong> Access elements using index or iterate
                with <code>foreach</code>.
              </li>
              <li className="list-group-item">
                <strong>Update:</strong> Modify elements using index.
              </li>
              <li className="list-group-item">
                <strong>Delete:</strong> Remove elements using{" "}
                <code>Remove()</code>, <code>RemoveAt()</code>, or{" "}
                <code>RemoveAll()</code>.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Practical Example */}
      <section className="mb-4">
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <h2 className="h4 text-warning">3. Practical Hands-on Example</h2>
            <pre className="bg-dark text-light p-3 rounded mt-3">
              {`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        // Create List
        List<int> numbers = new List<int>();

        // Add elements
        numbers.Add(10);
        numbers.Add(20);
        numbers.Add(30);

        // Insert element at index 1
        numbers.Insert(1, 15);

        // Read elements (Traversal)
        Console.WriteLine("List Elements:");
        foreach(int num in numbers) {
            Console.WriteLine(num);
        }

        // Update element at index 2
        numbers[2] = 25;

        // Delete element by value
        numbers.Remove(20);

        // Delete element by index
        numbers.RemoveAt(0);

        // Search element
        int index = numbers.IndexOf(25);
        Console.WriteLine("Element 25 found at index: " + index);

        // Count elements
        Console.WriteLine("Total elements: " + numbers.Count);
    }
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* Tips & Best Practices */}
      <section className="mb-5">
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <h2 className="h4 text-info">4. Tips & Best Practices</h2>
            <ul className="list-group list-group-flush mt-2">
              <li className="list-group-item">
                Use <strong>List&lt;T&gt;</strong> when you need a dynamically
                sized collection of a specific type.
              </li>
              <li className="list-group-item">
                Prefer generic List&lt;T&gt; over non-generic ArrayList for type
                safety and performance.
              </li>
              <li className="list-group-item">
                Use <code>Contains()</code>, <code>IndexOf()</code>, and{" "}
                <code>Find()</code> for searching efficiently.
              </li>
              <li className="list-group-item">
                Always check <code>Count</code> before accessing elements to
                avoid <code>ArgumentOutOfRangeException</code>.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default List;
