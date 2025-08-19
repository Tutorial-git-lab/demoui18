import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaCode } from "react-icons/fa";
import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

function Reactlanguages() {
  const [languages, setLanguages] = useState([]);
  const [id, setId] = useState(0);
  const [name, setName] = useState("");
  const baseUrl = `${process.env.REACT_APP_BASE_URL}/Languages`;

  useEffect(() => {
    loadLanguages();
  }, []);

  const loadLanguages = () => {
    axios.get(baseUrl).then((res) => setLanguages(res.data));
  };

  const toast = (icon, title) => {
    Swal.fire({
      toast: true,
      position: "top-end",
      icon,
      title,
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true,
    });
  };

  const handleSave = () => {
    const data = { id, name: name.trim() };

    if (!data.name) {
      toast("warning", "Language name required");
      return;
    }

    if (id === 0) {
      axios.post(baseUrl, data).then(() => {
        toast("success", "Language added");
        resetForm();
        loadLanguages();
      });
    } else {
      axios.put(baseUrl, data).then(() => {
        toast("success", "Language updated");
        resetForm();
        loadLanguages();
      });
    }
  };

  const handleEdit = (language) => {
    setId(language.id);
    setName(language.name);
  };

  const handleDelete = (langId) => {
    Swal.fire({
      title: "Delete language?",
      text: "This cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes",
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`${baseUrl}/${langId}`).then(() => {
          toast("success", "Language deleted");
          loadLanguages();
        });
      }
    });
  };

  const resetForm = () => {
    setId(0);
    setName("");
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container bg-white p-5 shadow-sm rounded">
        <h1 className="text-center text-primary fw-bold mb-5">
          CRUD Operation - React
        </h1>

        {/* Language Form Card */}
        <div className="card mb-4 shadow-sm rounded-3">
          <div className="card-header d-flex align-items-center gap-2 text-primary fw-bold">
            <FaCode /> Add / Edit Language
          </div>
          <div className="card-body">
            <div className="row g-3 align-items-end">
              <div className="col-md-8">
                <label className="form-label">Language Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter language name"
                />
              </div>
              <div className="col-md-4 d-flex gap-2">
                <button
                  className="btn btn-primary flex-grow-1"
                  onClick={handleSave}
                >
                  {id === 0 ? "Add Language" : "Update Language"}
                </button>
                <button
                  className="btn btn-secondary flex-grow-1"
                  onClick={resetForm}
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Languages Table */}
        <div className="card shadow-sm rounded-3">
          <div className="card-header d-flex align-items-center gap-2 text-primary fw-bold">
            <FaBook /> Languages List
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-striped table-bordered mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {languages.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="text-center py-3">
                        No languages found.
                      </td>
                    </tr>
                  ) : (
                    languages.map((lang) => (
                      <tr key={lang.id}>
                        <td>{lang.id}</td>
                        <td>{lang.name}</td>
                        <td className="text-center">
                          <button
                            className="btn btn-sm btn-warning me-2"
                            onClick={() => handleEdit(lang)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(lang.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="card mt-4 shadow-sm rounded-3">
          <div className="card-header d-flex align-items-center gap-2 text-primary fw-bold">
            <FaBook /> Summary
          </div>
          <div className="card-body">
            <ul
              className="mb-0"
              style={{ fontSize: "1.1rem", lineHeight: "1.6" }}
            >
              <li>
                ✅ Full CRUD operations with Axios (GET, POST, PUT, DELETE)
              </li>
              <li>
                🟡 SweetAlert2 used for toast notifications and delete
                confirmation
              </li>
              <li>📝 Form handling with controlled components</li>
              <li>
                📋 Dynamic table rendering of languages with Edit & Delete
                actions
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reactlanguages;
