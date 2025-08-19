import { useState } from "react";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function DistrictStatic() {
  const [countries] = useState([
    { id: 1, name: "India" },
    { id: 2, name: "USA" },
  ]);

  const [states] = useState([
    { id: 1, name: "Maharashtra", countryId: 1 },
    { id: 2, name: "Gujarat", countryId: 1 },
    { id: 3, name: "California", countryId: 2 },
    { id: 4, name: "Texas", countryId: 2 },
  ]);

  const [districts, setDistricts] = useState([
    { id: 1, name: "Pune", countryId: 1, stateId: 1 },
    { id: 2, name: "Ahmedabad", countryId: 1, stateId: 2 },
    { id: 3, name: "San Francisco", countryId: 2, stateId: 3 },
  ]);

  const [id, setId] = useState(0);
  const [name, setName] = useState("");
  const [countryId, setCountryId] = useState(0);
  const [stateId, setStateId] = useState(0);

  const handleSave = () => {
    if (name.trim() === "" || countryId === 0 || stateId === 0) {
      Swal.fire("Validation Error", "All fields are required", "warning");
      return;
    }

    if (id === 0) {
      const newDistrict = {
        id:
          districts.length > 0
            ? Math.max(...districts.map((d) => d.id)) + 1
            : 1,
        name,
        countryId,
        stateId,
      };
      setDistricts([...districts, newDistrict]);
      Swal.fire("Success", "District added successfully!", "success");
    } else {
      const updated = districts.map((d) =>
        d.id === id ? { ...d, name, countryId, stateId } : d
      );
      setDistricts(updated);
      Swal.fire("Success", "District updated successfully!", "success");
    }

    resetForm();
  };

  const handleEdit = (district) => {
    setId(district.id);
    setName(district.name);
    setCountryId(district.countryId);
    setStateId(district.stateId);
  };

  const handleDelete = (districtId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        setDistricts(districts.filter((d) => d.id !== districtId));
        Swal.fire("Deleted!", "District has been deleted.", "success");
      }
    });
  };

  const resetForm = () => {
    setId(0);
    setName("");
    setCountryId(0);
    setStateId(0);
  };

  const filteredStates = states.filter((s) => s.countryId === countryId);

  return (
    <div className="container py-5">
      <div className="card shadow-lg border-0 rounded-4">
        <div
          className="card-header bg-gradient text-white d-flex justify-content-between align-items-center rounded-top-4"
          style={{ background: "linear-gradient(45deg, #007bff, #6610f2)" }}
        >
          <h4 className="mb-0">
            <i className="bi bi-geo-alt-fill me-2"></i>Manage Districts
          </h4>
        </div>

        <div className="card-body">
          {/* Form Section */}
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <label className="form-label fw-semibold">Select Country</label>
              <select
                className="form-select shadow-sm"
                value={countryId}
                onChange={(e) => {
                  setCountryId(parseInt(e.target.value));
                  setStateId(0);
                }}
              >
                <option value={0}>Choose...</option>
                {countries.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Select State</label>
              <select
                className="form-select shadow-sm"
                value={stateId}
                onChange={(e) => setStateId(parseInt(e.target.value))}
                disabled={countryId === 0}
              >
                <option value={0}>Choose...</option>
                {filteredStates.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">District Name</label>
              <input
                type="text"
                className="form-control shadow-sm"
                placeholder="Enter District Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mb-4">
            <button
              className={`btn ${
                id === 0 ? "btn-success" : "btn-warning"
              } shadow-sm me-2`}
              onClick={handleSave}
            >
              <i
                className={`bi ${
                  id === 0 ? "bi-plus-circle" : "bi-pencil-square"
                } me-1`}
              ></i>
              {id === 0 ? "Add District" : "Update District"}
            </button>
            {id !== 0 && (
              <button
                className="btn btn-secondary shadow-sm"
                onClick={resetForm}
              >
                <i className="bi bi-x-circle me-1"></i>Cancel
              </button>
            )}
          </div>

          {/* Table */}
          <div className="table-responsive">
            <table className="table table-hover table-bordered align-middle shadow-sm">
              <thead className="table-dark text-center">
                <tr>
                  <th>ID</th>
                  <th>Country</th>
                  <th>State</th>
                  <th>District</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {districts.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center text-muted">
                      <i className="bi bi-exclamation-circle me-2"></i>No
                      districts found.
                    </td>
                  </tr>
                ) : (
                  districts.map((d) => (
                    <tr key={d.id}>
                      <td className="text-center">
                        <span className="badge bg-primary">{d.id}</span>
                      </td>
                      <td>
                        {countries.find((c) => c.id === d.countryId)?.name ||
                          ""}
                      </td>
                      <td>
                        {states.find((s) => s.id === d.stateId)?.name || ""}
                      </td>
                      <td>{d.name}</td>
                      <td className="text-center">
                        <div className="btn-group">
                          <button
                            className="btn btn-sm btn-outline-warning"
                            onClick={() => handleEdit(d)}
                          >
                            <i className="bi bi-pencil-fill"></i>
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(d.id)}
                          >
                            <i className="bi bi-trash-fill"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DistrictStatic;
