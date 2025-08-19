import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Dsaquestions() {
  return (
    <div className="container my-5">
      {/* Card Header */}
      <div className="text-center mb-4">
        <h1 className="display-4 fw-bold text-primary">DSA Questions</h1>
        <p className="lead text-muted">
          Explore important Data Structures and Algorithms questions with
          examples
        </p>
      </div>

      {/* Questions Section */}
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h5 className="card-title text-success">1. Array & Strings</h5>
              <p className="card-text">
                Learn about arrays, strings, and common operations like
                searching, sorting, and manipulation.
              </p>
              <button className="btn btn-outline-primary btn-sm">
                View Questions
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h5 className="card-title text-success">2. Linked List</h5>
              <p className="card-text">
                Explore singly, doubly, and circular linked lists with insertion
                and deletion examples.
              </p>
              <button className="btn btn-outline-primary btn-sm">
                View Questions
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h5 className="card-title text-success">3. Stack & Queue</h5>
              <p className="card-text">
                Understand stack (LIFO) and queue (FIFO) operations with
                practical use cases.
              </p>
              <button className="btn btn-outline-primary btn-sm">
                View Questions
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h5 className="card-title text-success">4. Trees & Graphs</h5>
              <p className="card-text">
                Master binary trees, BST, DFS, BFS, and graph traversal
                techniques.
              </p>
              <button className="btn btn-outline-primary btn-sm">
                View Questions
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dsaquestions;
