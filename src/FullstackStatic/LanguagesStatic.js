import { useState } from "react";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEdit, FaTrash, FaPlus, FaRedo } from "react-icons/fa";

function LanguagesStatic() {
  const [languages, setLanguages] = useState([
    { id: 1, name: "English" },
    { id: 2, name: "Hindi" },
    { id: 3, name: "Spanish" },
  ]);
  const [id, setId] = useState(0);
  const [name, setName] = useState("");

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
    if (!name.trim()) {
      toast("warning", "Language name required");
      return;
    }

    if (id === 0) {
      // Add new language
      const newLang = { id: languages.length + 1, name };
      setLanguages([...languages, newLang]);
      toast("success", "Language added");
    } else {
      // Update existing language
      const updated = languages.map((lang) =>
        lang.id === id ? { ...lang, name } : lang
      );
      setLanguages(updated);
      toast("success", "Language updated");
    }

    resetForm();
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
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        setLanguages(languages.filter((lang) => lang.id !== langId));
        toast("success", "Language deleted");
      }
    });
  };

  const resetForm = () => {
    setId(0);
    setName("");
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg border-0">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">🌐 Manage Languages</h4>
        </div>
        <div className="card-body">
          <div className="mb-3 d-flex gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="Enter Language Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button className="btn btn-success" onClick={handleSave}>
              {id === 0 ? <FaPlus /> : <FaEdit />} {id === 0 ? "Add" : "Update"}
            </button>
            <button className="btn btn-secondary" onClick={resetForm}>
              <FaRedo /> Reset
            </button>
          </div>

          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th style={{ width: "80px" }}>Id</th>
                <th>Name</th>
                <th style={{ width: "160px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {languages.map((lang) => (
                <tr key={lang.id}>
                  <td>
                    <span className="badge bg-secondary">{lang.id}</span>
                  </td>
                  <td>{lang.name}</td>
                  <td>
                    <div className="btn-group">
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => handleEdit(lang)}
                      >
                        <FaEdit /> Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(lang.id)}
                      >
                        <FaTrash /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {languages.length === 0 && (
                <tr>
                  <td colSpan="3" className="text-center text-muted">
                    No languages added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default LanguagesStatic;
