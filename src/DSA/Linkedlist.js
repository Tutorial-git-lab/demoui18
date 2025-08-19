import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Linkedlist() {
  return (
    <div className="container my-5">
      <div className="text-center mb-4">
        <h1 className="fw-bold text-primary">Linked List in C# (DSA)</h1>
        <p className="text-muted">
          A complete guide with explanation, code, and best practices
        </p>
      </div>

      {/* Introduction */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h3 className="card-title text-secondary">1. Introduction</h3>
          <p className="card-text">
            A <strong>Linked List</strong> is a linear data structure where
            elements (nodes) are stored in non-contiguous memory locations and
            connected via pointers. It allows efficient insertion and deletion.
          </p>
        </div>
      </div>

      {/* Types of Linked List */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h3 className="card-title text-secondary">2. Types of Linked List</h3>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>Singly Linked List:</strong> Each node points to the next
              node.
            </li>
            <li className="list-group-item">
              <strong>Doubly Linked List:</strong> Each node points to both
              previous and next nodes.
            </li>
            <li className="list-group-item">
              <strong>Circular Linked List:</strong> Last node points back to
              the first node.
            </li>
          </ul>
        </div>
      </div>

      {/* Common Operations */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h3 className="card-title text-secondary">3. Common Operations</h3>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">Traversal</li>
            <li className="list-group-item">
              Insertion (beginning, end, specific position)
            </li>
            <li className="list-group-item">
              Deletion (beginning, end, specific position)
            </li>
            <li className="list-group-item">Searching for an element</li>
            <li className="list-group-item">Update element</li>
          </ul>
        </div>
      </div>

      {/* Practical Example */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h3 className="card-title text-secondary">
            4. Practical Hands-on Example: Singly Linked List
          </h3>
          <pre className="bg-dark text-light p-3 rounded">
            {`using System;
using System.Collections.Generic;

class Program {
    static void Main() {
        // Create a LinkedList of integers
        LinkedList<int> numbers = new LinkedList<int>();

        // Add elements at the end
        numbers.AddLast(10);
        numbers.AddLast(20);
        numbers.AddLast(30);

        // Add element at the beginning
        numbers.AddFirst(5);

        // Traversal
        Console.WriteLine("Linked List Elements:");
        foreach(int num in numbers) {
            Console.WriteLine(num);
        }

        // Remove element
        numbers.Remove(20);

        // Remove first element
        numbers.RemoveFirst();

        // Remove last element
        numbers.RemoveLast();

        // Search element
        bool exists = numbers.Contains(30);
        Console.WriteLine("Contains 30? " + exists);

        // Count elements
        Console.WriteLine("Total Elements: " + numbers.Count);
    }
}`}
          </pre>
        </div>
      </div>

      {/* Tips & Best Practices */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h3 className="card-title text-secondary">
            5. Tips & Best Practices
          </h3>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              Use LinkedList when frequent insertions and deletions are needed.
            </li>
            <li className="list-group-item">
              For random access, arrays or <code>List&lt;T&gt;</code> are more
              efficient.
            </li>
            <li className="list-group-item">
              LinkedList in C# is doubly-linked by default.
            </li>
            <li className="list-group-item">
              Use <code>AddFirst</code>, <code>AddLast</code>,{" "}
              <code>Remove</code>, and <code>Contains</code> for basic
              operations.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Linkedlist;
