import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Linearsearch() {
  return (
    <div className="container my-5">
      <div className="card shadow-lg border-0 rounded-3">
        <div className="card-body">
          {/* Title */}
          <h1 className="card-title text-center text-primary mb-4">
            🔎 Linear Search in C# (DSA)
          </h1>

          {/* Introduction */}
          <section className="mb-4">
            <h4 className="text-success">1. Introduction</h4>
            <p>
              <strong>Linear Search</strong> is a simple searching algorithm
              used to find the position of a target element in a collection. It
              checks each element one by one until the target is found or the
              end of the collection is reached.
            </p>
          </section>

          {/* How Linear Search Works */}
          <section className="mb-4">
            <h4 className="text-success">2. How Linear Search Works</h4>
            <ol className="list-group list-group-numbered">
              <li className="list-group-item">
                Start from the first element of the array/list.
              </li>
              <li className="list-group-item">
                Compare the current element with the target element.
              </li>
              <li className="list-group-item">
                If it matches, return the index.
              </li>
              <li className="list-group-item">
                If not, move to the next element.
              </li>
              <li className="list-group-item">
                Repeat until the target is found or collection ends.
              </li>
            </ol>
          </section>

          {/* Complexity */}
          <section className="mb-4">
            <h4 className="text-success">3. Time Complexity</h4>
            <ul className="list-group">
              <li className="list-group-item">
                <span className="badge bg-success me-2">Best Case</span> O(1)
                (target at first position)
              </li>
              <li className="list-group-item">
                <span className="badge bg-warning text-dark me-2">
                  Average Case
                </span>{" "}
                O(n)
              </li>
              <li className="list-group-item">
                <span className="badge bg-danger me-2">Worst Case</span> O(n)
              </li>
            </ul>
          </section>

          {/* Practical Example */}
          <section className="mb-4">
            <h4 className="text-success">4. Practical Hands-on Example</h4>
            <pre className="bg-dark text-white p-3 rounded">
              {`using System;

class Program {
    static int LinearSearch(int[] arr, int target) {
        for(int i = 0; i < arr.Length; i++) {
            if(arr[i] == target) return i; // Element found
        }
        return -1; // Element not found
    }

    static void Main() {
        int[] numbers = {10, 20, 30, 40, 50};
        int target = 30;

        int index = LinearSearch(numbers, target);
        if(index != -1) Console.WriteLine("Element found at index: " + index);
        else Console.WriteLine("Element not found");
    }
}`}
            </pre>
          </section>

          {/* Tips */}
          <section>
            <h4 className="text-success">5. Tips & Best Practices</h4>
            <ul className="list-group">
              <li className="list-group-item">
                ✅ Use Linear Search for small datasets or unsorted collections.
              </li>
              <li className="list-group-item">
                ⚡ For large/sorted datasets, prefer Binary Search.
              </li>
              <li className="list-group-item">
                🔒 Always check array bounds to avoid{" "}
                <code>IndexOutOfRangeException</code>.
              </li>
              <li className="list-group-item">
                🛠️ Use <code>List&lt;T&gt;.IndexOf()</code> in C# for built-in
                search.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Linearsearch;
