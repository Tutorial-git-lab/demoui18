import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Quicksort() {
  return (
    <div className="container my-5">
      <div className="text-center mb-4">
        <h1 className="fw-bold text-primary">Quick Sort in C# (DSA)</h1>
        <p className="text-muted">
          A highly efficient <strong>Divide and Conquer</strong> sorting
          algorithm
        </p>
      </div>

      {/* Introduction */}
      <div className="card mb-4 shadow-sm border-0">
        <div className="card-body">
          <h3 className="card-title text-secondary">1. Introduction</h3>
          <p className="card-text">
            Quick Sort is a highly efficient sorting algorithm based on the{" "}
            <strong>Divide and Conquer</strong> principle. It picks a pivot
            element, partitions the array around the pivot, and recursively
            sorts the subarrays.
          </p>
        </div>
      </div>

      {/* How Quick Sort Works */}
      <div className="card mb-4 shadow-sm border-0">
        <div className="card-body">
          <h3 className="card-title text-secondary">2. How Quick Sort Works</h3>
          <ol className="list-group list-group-numbered">
            <li className="list-group-item">
              Choose a pivot element from the array.
            </li>
            <li className="list-group-item">
              Partition the array so that elements less than the pivot are on
              the left, and elements greater than the pivot are on the right.
            </li>
            <li className="list-group-item">
              Recursively apply Quick Sort to the left and right subarrays.
            </li>
            <li className="list-group-item">
              Combine results into a sorted array.
            </li>
          </ol>
        </div>
      </div>

      {/* Time Complexity */}
      <div className="card mb-4 shadow-sm border-0">
        <div className="card-body">
          <h3 className="card-title text-secondary">3. Time Complexity</h3>
          <ul className="list-group">
            <li className="list-group-item">
              <span className="badge bg-success me-2">Best Case</span> O(n log
              n)
            </li>
            <li className="list-group-item">
              <span className="badge bg-info me-2">Average Case</span> O(n log
              n)
            </li>
            <li className="list-group-item">
              <span className="badge bg-danger me-2">Worst Case</span> O(n²)
              (poor pivot selection)
            </li>
          </ul>
        </div>
      </div>

      {/* Practical Example */}
      <div className="card mb-4 shadow-sm border-0">
        <div className="card-body">
          <h3 className="card-title text-secondary">
            4. Practical Hands-on Example
          </h3>
          <pre className="bg-dark text-white p-3 rounded">
            {`using System;

class Program {
    static void QuickSort(int[] arr, int low, int high) {
        if(low < high) {
            int pivotIndex = Partition(arr, low, high);
            QuickSort(arr, low, pivotIndex - 1);
            QuickSort(arr, pivotIndex + 1, high);
        }
    }

    static int Partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;

        for(int j = low; j < high; j++) {
            if(arr[j] < pivot) {
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        int temp1 = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp1;

        return i + 1;
    }

    static void Main() {
        int[] numbers = { 30, 10, 50, 20, 40 };
        QuickSort(numbers, 0, numbers.Length - 1);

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
      <div className="card mb-5 shadow-sm border-0">
        <div className="card-body">
          <h3 className="card-title text-secondary">
            5. Tips & Best Practices
          </h3>
          <ul className="list-group">
            <li className="list-group-item">
              Quick Sort is efficient for large datasets.
            </li>
            <li className="list-group-item">
              Choose pivot carefully (random pivot or median-of-three) to avoid
              worst-case performance.
            </li>
            <li className="list-group-item">
              Use iterative Quick Sort or hybrid algorithms for very large
              arrays.
            </li>
            <li className="list-group-item">
              Quick Sort is not stable; equal elements may change relative
              positions.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Quicksort;
