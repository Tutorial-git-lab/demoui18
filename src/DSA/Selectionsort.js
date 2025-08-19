import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Selectionsort() {
  return (
    <div className="container my-5">
      {/* Page Title */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">Selection Sort in C# (DSA)</h1>
        <p className="text-muted">
          Learn how Selection Sort works with example & code.
        </p>
      </div>

      {/* Introduction */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h4 className="card-title text-secondary">1. Introduction</h4>
          <p className="card-text">
            Selection Sort is a simple comparison-based sorting algorithm. It
            repeatedly selects the minimum element from the unsorted part of the
            array and swaps it with the first unsorted element.
          </p>
        </div>
      </div>

      {/* How Selection Sort Works */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h4 className="card-title text-secondary">
            2. How Selection Sort Works
          </h4>
          <ol className="list-group list-group-numbered">
            <li className="list-group-item">
              Start with the first element as the minimum.
            </li>
            <li className="list-group-item">
              Compare it with all other elements in the unsorted part of the
              array.
            </li>
            <li className="list-group-item">
              Find the minimum element and swap it with the first element.
            </li>
            <li className="list-group-item">
              Move the boundary of the sorted and unsorted subarrays forward.
            </li>
            <li className="list-group-item">
              Repeat until the array is completely sorted.
            </li>
          </ol>
        </div>
      </div>

      {/* Time Complexity */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h4 className="card-title text-secondary">3. Time Complexity</h4>
          <ul className="list-group">
            <li className="list-group-item">
              Best Case: <span className="fw-bold">O(n²)</span>
            </li>
            <li className="list-group-item">
              Average Case: <span className="fw-bold">O(n²)</span>
            </li>
            <li className="list-group-item">
              Worst Case: <span className="fw-bold">O(n²)</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Practical Example */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h4 className="card-title text-secondary">
            4. Practical Hands-on Example
          </h4>
          <pre className="bg-dark text-light p-3 rounded">
            {`using System;

class Program {
    static void SelectionSort(int[] arr) {
        int n = arr.Length;

        for(int i = 0; i < n - 1; i++) {
            int minIndex = i;

            // Find the minimum element in the unsorted part
            for(int j = i + 1; j < n; j++) {
                if(arr[j] < arr[minIndex]) {
                    minIndex = j;
                }
            }

            // Swap the found minimum with the first element
            int temp = arr[minIndex];
            arr[minIndex] = arr[i];
            arr[i] = temp;
        }
    }

    static void Main() {
        int[] numbers = { 64, 25, 12, 22, 11 };
        SelectionSort(numbers);

        Console.WriteLine("Sorted Array:");
        foreach(var num in numbers) {
            Console.WriteLine(num);
        }
    }
}`}
          </pre>
        </div>
      </div>

      {/* Tips & Best Practices */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h4 className="card-title text-secondary">
            5. Tips & Best Practices
          </h4>
          <ul className="list-group">
            <li className="list-group-item">
              Selection Sort is easy to implement but inefficient for large
              datasets.
            </li>
            <li className="list-group-item">
              It is an in-place sorting algorithm (no extra space required).
            </li>
            <li className="list-group-item">
              Selection Sort is not stable; equal elements may change relative
              positions.
            </li>
            <li className="list-group-item">
              Best suited for small datasets or educational purposes.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Selectionsort;
