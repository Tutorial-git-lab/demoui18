import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaProjectDiagram,
  FaJava,
  FaNodeJs,
  FaDatabase,
  FaAws,
  FaMicrosoft,
  FaReact,
} from "react-icons/fa";
import { SiDotnet, SiSpringboot, SiNextdotjs, SiAngular } from "react-icons/si";

function Header({ setActiveMenu }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top">
      <div className="container-fluid">
        {/* Mobile toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu items */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mt-2 mb-lg-0 d-flex gap-4 flex-wrap">
            <li className="nav-item">
              <button
                className="btn btn-outline-light btn-sm d-flex align-items-center gap-1"
                onClick={() => setActiveMenu("Fullstack")}
              >
                <FaProjectDiagram /> Fullstack
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-secondary btn-sm d-flex align-items-center gap-1"
                onClick={() => setActiveMenu("Dotnet")}
              >
                <SiDotnet /> .NET Core
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-success btn-sm d-flex align-items-center gap-1"
                onClick={() => setActiveMenu("Springboot")}
              >
                <SiSpringboot /> Spring Boot
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-warning btn-sm d-flex align-items-center gap-1"
                onClick={() => setActiveMenu("Node")}
              >
                <FaNodeJs /> Node
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-danger btn-sm d-flex align-items-center gap-1"
                onClick={() => setActiveMenu("DSA")}
              >
                ⚡ DSA
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-dark btn-sm d-flex align-items-center gap-1"
                onClick={() => setActiveMenu("SQL")}
              >
                <FaDatabase /> SQL Server
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-outline-warning btn-sm d-flex align-items-center gap-1"
                onClick={() => setActiveMenu("AWS")}
              >
                <FaAws /> AWS
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-outline-info btn-sm d-flex align-items-center gap-1"
                onClick={() => setActiveMenu("Azure")}
              >
                <FaMicrosoft /> Azure
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-outline-primary btn-sm d-flex align-items-center gap-1"
                onClick={() => setActiveMenu("DevOps")}
              >
                DevOps
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-info btn-sm d-flex align-items-center gap-1"
                onClick={() => setActiveMenu("React")}
              >
                <FaReact /> React
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-primary btn-sm d-flex align-items-center gap-1"
                onClick={() => setActiveMenu("Next")}
              >
                <SiNextdotjs /> Next
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-danger btn-sm d-flex align-items-center gap-1"
                onClick={() => setActiveMenu("Angular")}
              >
                <SiAngular /> Angular
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
