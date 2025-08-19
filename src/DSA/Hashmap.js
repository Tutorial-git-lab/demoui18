import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Hashmap() {
  return (
    <div className="container my-5">
      {/* Page Header */}
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold text-primary">
          HashMap / Dictionary CRUD Operations in C# (DSA)
        </h1>
        <p className="text-muted">
          Learn how to use Dictionary&lt;TKey, TValue&gt; and Hashtable in C#
        </p>
      </div>

      {/* Introduction */}
      <div className="card shadow-sm mb-4 border-0">
        <div className="card-body">
          <h2 className="h4 text-success">1. Introduction</h2>
          <p className="mt-2">
            In C#, a HashMap is implemented using{" "}
            <strong>Dictionary&lt;TKey, TValue&gt;</strong> or{" "}
            <strong>Hashtable</strong>. It stores key-value pairs and allows
            fast access, insertion, and deletion using keys.
          </p>
        </div>
      </div>

      {/* CRUD Operations */}
      <div className="card shadow-sm mb-4 border-0">
        <div className="card-body">
          <h2 className="h4 text-success">2. CRUD Operations</h2>
          <ul className="list-group list-group-flush mt-3">
            <li className="list-group-item">
              <strong>Create/Add:</strong> <code>Add(key, value)</code> or{" "}
              <code>[key] = value</code>.
            </li>
            <li className="list-group-item">
              <strong>Read:</strong> Access using <code>[key]</code> or{" "}
              <code>TryGetValue()</code>.
            </li>
            <li className="list-group-item">
              <strong>Update:</strong> Modify value using{" "}
              <code>[key] = newValue</code>.
            </li>
            <li className="list-group-item">
              <strong>Delete:</strong> Remove key-value pair using{" "}
              <code>Remove(key)</code>.
            </li>
            <li className="list-group-item">
              <strong>Check Existence:</strong> <code>ContainsKey()</code> or{" "}
              <code>ContainsValue()</code>.
            </li>
          </ul>
        </div>
      </div>

      {/* Practical Example */}
      <div className="card shadow-sm mb-4 border-0">
        <div className="card-body">
          <h2 className="h4 text-success">3. Practical Hands-on Example</h2>
          <pre className="bg-dark text-light p-3 rounded mt-3">
            {`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        // Create a HashMap using Dictionary
        Dictionary<int, string> employees = new Dictionary<int, string>();

        // Add elements
        employees.Add(1, "John");
        employees.Add(2, "Alice");
        employees[3] = "Bob"; // Using indexer

        // Read element
        Console.WriteLine("Employee with ID 2: " + employees[2]);

        // Update element
        employees[2] = "Alicia";

        // Delete element
        employees.Remove(1);

        // Check if key exists
        if(employees.ContainsKey(3)) {
            Console.WriteLine("Employee 3 exists: " + employees[3]);
        }

        // Traversal
        Console.WriteLine("All Employees:");
        foreach(var kvp in employees) {
            Console.WriteLine("ID: " + kvp.Key + ", Name: " + kvp.Value);
        }

        // Count
        Console.WriteLine("Total Employees: " + employees.Count);
    }
}`}
          </pre>
        </div>
      </div>

      {/* Tips & Best Practices */}
      <div className="card shadow-sm mb-5 border-0">
        <div className="card-body">
          <h2 className="h4 text-success">4. Tips & Best Practices</h2>
          <ul className="list-group list-group-flush mt-3">
            <li className="list-group-item">
              Use <strong>Dictionary</strong> for type-safe, generic key-value
              storage.
            </li>
            <li className="list-group-item">
              Use <strong>Hashtable</strong> for non-generic, object-based
              key-value storage.
            </li>
            <li className="list-group-item">
              Keys must be unique; values can be duplicated.
            </li>
            <li className="list-group-item">
              Prefer <code>TryGetValue()</code> for safe access without
              exceptions.
            </li>
            <li className="list-group-item">
              Dictionary provides faster access compared to List for key-based
              lookup.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Hashmap;
