import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Kubernetes() {
  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">
        ☸️ Kubernetes Setup on Windows
      </h2>

      {/* 1. Prerequisites */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-primary text-white fw-bold">
          1. ✅ Prerequisites
        </div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">Windows 10/11 64-bit</li>
            <li className="list-group-item">
              Docker Desktop installed (with Kubernetes enabled)
            </li>
            <li className="list-group-item">kubectl CLI installed</li>
            <li className="list-group-item">Administrative privileges</li>
          </ul>
        </div>
      </div>

      {/* 2. Install kubectl */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-success text-white fw-bold">
          2. 🔹 Install kubectl CLI
        </div>
        <div className="card-body">
          <pre className="bg-dark text-light p-3 rounded">
            {`# Using Chocolatey
choco install kubernetes-cli

# Verify installation
kubectl version --client`}
          </pre>
        </div>
      </div>

      {/* 3. Enable Kubernetes */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-info text-white fw-bold">
          3. 🔹 Enable Kubernetes in Docker Desktop
        </div>
        <div className="card-body">
          <pre className="bg-dark text-light p-3 rounded">
            {`# Open Docker Desktop
# Go to Settings > Kubernetes
# Check "Enable Kubernetes"
# Click Apply & Restart

# Verify Kubernetes status
kubectl cluster-info`}
          </pre>
        </div>
      </div>

      {/* 4. Verify Cluster */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-warning fw-bold">
          4. 🔹 Verify Cluster
        </div>
        <div className="card-body">
          <pre className="bg-dark text-light p-3 rounded">
            {`kubectl get nodes
# Example output:
# NAME             STATUS   ROLES    AGE   VERSION
# docker-desktop   Ready    master   10m   v1.27.0`}
          </pre>
        </div>
      </div>

      {/* 5. Deploy Pod */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-secondary text-white fw-bold">
          5. 🔹 Deploy First Pod
        </div>
        <div className="card-body">
          <pre className="bg-dark text-light p-3 rounded">
            {`kubectl run hello-k8s --image=nginx --port=80

# Check pod status
kubectl get pods`}
          </pre>
        </div>
      </div>

      {/* 6. Expose Pod */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-danger text-white fw-bold">
          6. 🔹 Expose Pod as Service
        </div>
        <div className="card-body">
          <pre className="bg-dark text-light p-3 rounded">
            {`kubectl expose pod hello-k8s --type=NodePort --port=80

# Get service info
kubectl get svc
# Note the NodePort and access via http://localhost:<NodePort>`}
          </pre>
        </div>
      </div>

      {/* 7. Create Deployment */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-primary text-white fw-bold">
          7. 🔹 Create Deployment
        </div>
        <div className="card-body">
          <pre className="bg-dark text-light p-3 rounded">
            {`kubectl create deployment nginx-deploy --image=nginx

# Scale deployment
kubectl scale deployment nginx-deploy --replicas=3

# Check pods
kubectl get pods`}
          </pre>
        </div>
      </div>

      {/* 8. Expose Deployment */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-success text-white fw-bold">
          8. 🔹 Create a Service for Deployment
        </div>
        <div className="card-body">
          <pre className="bg-dark text-light p-3 rounded">
            {`kubectl expose deployment nginx-deploy --type=NodePort --port=80

# Access via browser on NodePort`}
          </pre>
        </div>
      </div>

      {/* 9. Summary */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-dark text-white fw-bold">
          9. 🔹 Summary
        </div>
        <div className="card-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              ☸️ Kubernetes enabled via Docker Desktop
            </li>
            <li className="list-group-item">
              ✅ kubectl installed and verified
            </li>
            <li className="list-group-item">🟢 Pod and Deployment created</li>
            <li className="list-group-item">
              🌐 Services exposed using NodePort
            </li>
            <li className="list-group-item">
              ⚡ Ready to deploy microservices or apps like React, Node.js, .NET
              Core
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
