import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Dictionary() {
  return (
    <div className="container py-5">
      {/* Main Heading */}
      <h1 className="text-center fw-bold text-primary mb-5">
        Dictionary&lt;TKey, TValue&gt; CRUD Operations in C# (DSA)
      </h1>

      {/* Introduction */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-primary text-white fw-bold">
          1. Introduction
        </div>
        <div className="card-body">
          <p className="card-text">
            <strong>Dictionary&lt;TKey, TValue&gt;</strong> is a generic
            collection in C# that stores key-value pairs. It allows fast lookup,
            addition, and removal of items using keys.
          </p>
        </div>
      </div>

      {/* CRUD Operations */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-success text-white fw-bold">
          2. CRUD Operations
        </div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>Create/Add:</strong> Use <code>Add(key, value)</code> or
              indexer <code>[key] = value</code>.
            </li>
            <li className="list-group-item">
              <strong>Read:</strong> Access values using <code>[key]</code> or{" "}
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
              <strong>Check Existence:</strong> Use <code>ContainsKey()</code>{" "}
              or <code>ContainsValue()</code>.
            </li>
          </ul>
        </div>
      </div>

      {/* Practical Example */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-info text-white fw-bold">
          3. Practical Hands-on Example
        </div>
        <div className="card-body">
          <pre className="bg-dark text-white p-3 rounded">
            {`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        // Create Dictionary
        Dictionary<int, string> students = new Dictionary<int, string>();

        // Add elements
        students.Add(101, "Alice");
        students.Add(102, "Bob");
        students[103] = "Charlie"; // Using indexer

        // Read elements
        Console.WriteLine("Student with ID 102: " + students[102]);

        // Update element
        students[102] = "Robert";

        // Delete element
        students.Remove(101);

        // Check if key exists
        if(students.ContainsKey(103)) {
            Console.WriteLine("Student 103 exists: " + students[103]);
        }

        // Traversal
        Console.WriteLine("All Students:");
        foreach(var kvp in students) {
            Console.WriteLine("ID: " + kvp.Key + ", Name: " + kvp.Value);
        }

        // Count
        Console.WriteLine("Total Students: " + students.Count);
    }
}`}
          </pre>
        </div>
      </div>

      {/* Tips & Best Practices */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-warning fw-bold">
          4. Tips & Best Practices
        </div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              Use Dictionary when you need fast lookup using keys.
            </li>
            <li className="list-group-item">
              Keys must be unique; values can be duplicated.
            </li>
            <li className="list-group-item">
              Use <code>TryGetValue()</code> to safely retrieve values without
              exceptions.
            </li>
            <li className="list-group-item">
              Dictionary is more efficient than List for key-based access.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dictionary;
