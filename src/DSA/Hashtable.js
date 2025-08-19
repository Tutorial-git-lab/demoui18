import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Hashtable() {
  return (
    <div className="container my-5">
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body">
          <h1 className="text-center text-primary fw-bold mb-4">
            Hashtable CRUD Operations in C# (DSA)
          </h1>

          {/* Introduction */}
          <section className="mb-4">
            <h2 className="h4 fw-bold border-bottom pb-2 text-secondary">
              1. Introduction
            </h2>
            <p className="mt-2">
              <strong>Hashtable</strong> is a non-generic collection in C# that
              stores key-value pairs. It provides fast lookup, addition, and
              removal of elements using keys. Hashtable is part of the{" "}
              <strong>System.Collections</strong> namespace.
            </p>
          </section>

          {/* CRUD Operations */}
          <section className="mb-4">
            <h2 className="h4 fw-bold border-bottom pb-2 text-secondary">
              2. CRUD Operations
            </h2>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <strong>Create/Add:</strong> <code>Add(key, value)</code> or{" "}
                <code>[key] = value</code>.
              </li>
              <li className="list-group-item">
                <strong>Read:</strong> Access values using <code>[key]</code> or{" "}
                <code>ContainsKey()</code>.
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
          </section>

          {/* Practical Example */}
          <section className="mb-4">
            <h2 className="h4 fw-bold border-bottom pb-2 text-secondary">
              3. Practical Hands-on Example
            </h2>
            <pre className="bg-dark text-light p-3 rounded">
              {`using System;
using System.Collections;

class Program {
    static void Main() {
        // Create Hashtable
        Hashtable employees = new Hashtable();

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
        foreach(DictionaryEntry entry in employees) {
            Console.WriteLine("ID: " + entry.Key + ", Name: " + entry.Value);
        }

        // Count
        Console.WriteLine("Total Employees: " + employees.Count);
    }
}`}
            </pre>
          </section>

          {/* Tips & Best Practices */}
          <section>
            <h2 className="h4 fw-bold border-bottom pb-2 text-secondary">
              4. Tips & Best Practices
            </h2>
            <ul className="list-group list-group-numbered">
              <li className="list-group-item">
                Hashtable stores key-value pairs as objects (non-generic).
              </li>
              <li className="list-group-item">
                Keys must be unique; values can be duplicated.
              </li>
              <li className="list-group-item">
                For type safety and better performance, consider using{" "}
                <code>Dictionary&lt;TKey, TValue&gt;</code>.
              </li>
              <li className="list-group-item">
                Use <code>ContainsKey()</code> and <code>ContainsValue()</code>{" "}
                to safely check existence.
              </li>
              <li className="list-group-item">
                Use foreach with <code>DictionaryEntry</code> to iterate over
                items.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Hashtable;
