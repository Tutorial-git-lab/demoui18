import { useState } from "react";
import Swal from "sweetalert2";

function CountryStatic() {
  const [countries, setCountries] = useState([
    { id: 1, name: "India" },
    { id: 2, name: "USA" },
    { id: 3, name: "UK" },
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
      toast("warning", "Country name is required");
      return;
    }

    if (id === 0) {
      const newCountry = {
        id:
          countries.length > 0
            ? Math.max(...countries.map((c) => c.id)) + 1
            : 1,
        name,
      };
      setCountries([...countries, newCountry]);
      toast("success", "Country added");
    } else {
      const updated = countries.map((c) => (c.id === id ? { ...c, name } : c));
      setCountries(updated);
      toast("success", "Country updated");
    }

    resetForm();
  };

  const handleEdit = (country) => {
    setId(country.id);
    setName(country.name);
  };

  const handleDelete = (countryId) => {
    Swal.fire({
      title: "Delete this country?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
    }).then((result) => {
      if (result.isConfirmed) {
        setCountries(countries.filter((c) => c.id !== countryId));
        toast("success", "Country deleted");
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
        {/* Header */}
        <div className="card-header bg-gradient bg-primary text-white">
          <h4 className="mb-0">
            <i className="bi bi-flag-fill me-2"></i> Country Management
          </h4>
        </div>

        {/* Body */}
        <div className="card-body">
          {/* Form Section */}
          <div className="row g-3 align-items-center mb-4">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Enter Country Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="col-md-6 d-flex">
              <button
                className={`btn btn-lg ${
                  id === 0 ? "btn-success" : "btn-warning"
                } me-2`}
                onClick={handleSave}
              >
                <i
                  className={`bi ${
                    id === 0 ? "bi-plus-circle" : "bi-arrow-repeat"
                  } me-1`}
                ></i>
                {id === 0 ? "Add Country" : "Update Country"}
              </button>
              {id !== 0 && (
                <button
                  className="btn btn-lg btn-secondary"
                  onClick={resetForm}
                >
                  <i className="bi bi-x-circle me-1"></i> Cancel
                </button>
              )}
            </div>
          </div>

          {/* Table Section */}
          <div className="table-responsive">
            <table className="table table-striped table-bordered table-hover align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th style={{ width: "80px" }}>ID</th>
                  <th>Name</th>
                  <th style={{ width: "200px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {countries.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-muted fw-bold py-4">
                      <i className="bi bi-info-circle me-2"></i>
                      No countries available
                    </td>
                  </tr>
                ) : (
                  countries.map((c) => (
                    <tr key={c.id}>
                      <td className="fw-bold">{c.id}</td>
                      <td>{c.name}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-warning me-2"
                          onClick={() => handleEdit(c)}
                        >
                          <i className="bi bi-pencil-square me-1"></i>Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(c.id)}
                        >
                          <i className="bi bi-trash me-1"></i>Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="card-footer text-muted text-end">
          Total Countries: <strong>{countries.length}</strong>
        </div>
      </div>
    </div>
  );
}

export default CountryStatic;
