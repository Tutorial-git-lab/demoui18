import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Binarysearch() {
  return (
    <div className="container my-4">
      <h1 className="text-center fw-bold mb-4 text-primary">
        Binary Search in C# (DSA)
      </h1>

      {/* Introduction */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-primary">1. Introduction</h2>
          <p className="text-muted">
            Binary Search is an efficient algorithm to find the position of a
            target element in a <strong>sorted array</strong>. It works by
            repeatedly dividing the search interval in half.
          </p>
        </div>
      </div>

      {/* How Binary Search Works */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-primary">2. How Binary Search Works</h2>
          <ol className="list-group list-group-numbered">
            <li className="list-group-item">
              Start with the entire sorted array.
            </li>
            <li className="list-group-item">Find the middle element.</li>
            <li className="list-group-item">
              If the middle element equals the target, return the index.
            </li>
            <li className="list-group-item">
              If the target is smaller, search the left half.
            </li>
            <li className="list-group-item">
              If the target is larger, search the right half.
            </li>
            <li className="list-group-item">
              Repeat until the target is found or the interval is empty.
            </li>
          </ol>
        </div>
      </div>

      {/* Time Complexity */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-primary">3. Time Complexity</h2>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              Best Case: O(1) (target found at middle)
            </li>
            <li className="list-group-item">Average Case: O(log n)</li>
            <li className="list-group-item">Worst Case: O(log n)</li>
          </ul>
        </div>
      </div>

      {/* Practical Example - Iterative */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-primary">
            4. Practical Hands-on Example: Iterative Binary Search
          </h2>
          <pre className="bg-dark text-light p-3 rounded">
            {`using System;

class Program {
    static int BinarySearch(int[] arr, int target) {
        int left = 0, right = arr.Length - 1;
        while(left <= right) {
            int mid = (left + right) / 2;
            if(arr[mid] == target) return mid;
            else if(arr[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1; // not found
    }

    static void Main() {
        int[] numbers = {10, 20, 30, 40, 50};
        int target = 30;

        int index = BinarySearch(numbers, target);
        if(index != -1) Console.WriteLine("Element found at index: " + index);
        else Console.WriteLine("Element not found");
    }
}`}
          </pre>
        </div>
      </div>

      {/* Practical Example - Recursive */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 text-primary">
            5. Practical Hands-on Example: Recursive Binary Search
          </h2>
          <pre className="bg-dark text-light p-3 rounded">
            {`using System;

class Program {
    static int BinarySearch(int[] arr, int left, int right, int target) {
        if(left > right) return -1;

        int mid = (left + right) / 2;
        if(arr[mid] == target) return mid;
        else if(arr[mid] > target) return BinarySearch(arr, left, mid - 1, target);
        else return BinarySearch(arr, mid + 1, right, target);
    }

    static void Main() {
        int[] numbers = {10, 20, 30, 40, 50};
        int target = 40;

        int index = BinarySearch(numbers, 0, numbers.Length - 1, target);
        if(index != -1) Console.WriteLine("Element found at index: " + index);
        else Console.WriteLine("Element not found");
    }
}`}
          </pre>
        </div>
      </div>

      {/* Tips & Best Practices */}
      <div className="card shadow-sm mb-5">
        <div className="card-body">
          <h2 className="h5 text-primary">6. Tips & Best Practices</h2>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              Binary Search works only on sorted arrays/lists.
            </li>
            <li className="list-group-item">
              Use iterative approach for large datasets to avoid stack overflow
              in recursion.
            </li>
            <li className="list-group-item">
              Always validate array boundaries to prevent out-of-range errors.
            </li>
            <li className="list-group-item">
              For dynamic collections, ensure the collection is sorted before
              applying binary search.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Binarysearch;
