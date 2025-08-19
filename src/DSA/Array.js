import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Array() {
  return (
    <div className="container my-4">
      <h1 className="text-center fw-bold mb-4 text-primary">
        Arrays (DSA in C#)
      </h1>

      {/* Introduction */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-primary">1. Introduction</h2>
          <p className="text-muted">
            An array is a collection of elements of the same type stored in
            contiguous memory locations. Arrays allow efficient access using an
            index.
          </p>
        </div>
      </div>

      {/* Types of Arrays */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-primary">2. Types of Arrays</h2>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>One-dimensional (1D) Array:</strong> Single row of
              elements.
            </li>
            <li className="list-group-item">
              <strong>Two-dimensional (2D) Array:</strong> Rows and columns,
              like a matrix.
            </li>
            <li className="list-group-item">
              <strong>Jagged Array:</strong> Array of arrays (rows can have
              different lengths).
            </li>
          </ul>
        </div>
      </div>

      {/* Array Operations */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-primary">3. Common Operations</h2>
          <ul className="list-group list-group-numbered">
            <li className="list-group-item">Traversal</li>
            <li className="list-group-item">Insertion</li>
            <li className="list-group-item">Deletion</li>
            <li className="list-group-item">
              Search (Linear Search, Binary Search)
            </li>
            <li className="list-group-item">Update</li>
          </ul>
        </div>
      </div>

      {/* Practical Examples - 1D Array */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-primary">4. Practical Hands-on: 1D Array</h2>
          <pre className="bg-dark text-light p-3 rounded">
            {`// C# Example
using System;

class Program {
    static void Main() {
        int[] arr = {10, 20, 30, 40, 50};

        // Traversal
        Console.WriteLine("Array Elements:");
        foreach(int num in arr) {
            Console.WriteLine(num);
        }

        // Update element at index 2
        arr[2] = 35;

        // Search element 40
        int index = Array.IndexOf(arr, 40);
        Console.WriteLine("Element 40 found at index: " + index);
    }
}`}
          </pre>
        </div>
      </div>

      {/* Practical Examples - 2D Array */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-primary">5. Practical Hands-on: 2D Array</h2>
          <pre className="bg-dark text-light p-3 rounded">
            {`// C# Example
using System;

class Program {
    static void Main() {
        int[,] matrix = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };

        // Traversal
        Console.WriteLine("Matrix Elements:");
        for(int i = 0; i < matrix.GetLength(0); i++) {
            for(int j = 0; j < matrix.GetLength(1); j++) {
                Console.Write(matrix[i,j] + " ");
            }
            Console.WriteLine();
        }

        // Accessing element at row 2, column 3
        Console.WriteLine("Element at (2,3): " + matrix[1,2]);
    }
}`}
          </pre>
        </div>
      </div>

      {/* Searching */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-primary">6. Searching in Array</h2>
          <pre className="bg-dark text-light p-3 rounded">
            {`// Linear Search
int LinearSearch(int[] arr, int target) {
    for(int i = 0; i < arr.Length; i++) {
        if(arr[i] == target) return i;
    }
    return -1;
}

// Binary Search (Array must be sorted)
int BinarySearch(int[] arr, int target) {
    int left = 0, right = arr.Length - 1;
    while(left <= right) {
        int mid = (left + right)/2;
        if(arr[mid] == target) return mid;
        else if(arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`}
          </pre>
        </div>
      </div>

      {/* Tips & Best Practices */}
      <div className="card shadow-sm mb-5">
        <div className="card-body">
          <h2 className="h5 text-primary">7. Tips & Best Practices</h2>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              Use arrays when size is fixed and known in advance.
            </li>
            <li className="list-group-item">
              For dynamic size, consider <code>List&lt;T&gt;</code> in C#.
            </li>
            <li className="list-group-item">
              Always check array bounds to avoid{" "}
              <code>IndexOutOfRangeException</code>.
            </li>
            <li className="list-group-item">
              Use built-in methods like <code>Array.Sort</code>,{" "}
              <code>Array.IndexOf</code> for efficiency.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Array;
