import { useState } from "react";
import Swal from "sweetalert2";

function StateStatic() {
  const [countries] = useState([
    { id: 1, name: "India" },
    { id: 2, name: "USA" },
  ]);

  const [states, setStates] = useState([
    { id: 1, name: "Maharashtra", countryId: 1 },
    { id: 2, name: "Gujarat", countryId: 1 },
    { id: 3, name: "California", countryId: 2 },
  ]);

  const [id, setId] = useState(0);
  const [name, setName] = useState("");
  const [countryId, setCountryId] = useState("");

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
      toast("warning", "State name is required");
      return;
    }
    if (!countryId) {
      toast("warning", "Please select a country");
      return;
    }

    if (id === 0) {
      const newState = {
        id: states.length > 0 ? Math.max(...states.map((s) => s.id)) + 1 : 1,
        name,
        countryId: parseInt(countryId),
      };
      setStates([...states, newState]);
      toast("success", "State added successfully");
    } else {
      const updated = states.map((s) =>
        s.id === id ? { ...s, name, countryId: parseInt(countryId) } : s
      );
      setStates(updated);
      toast("success", "State updated successfully");
    }
    resetForm();
  };

  const handleEdit = (state) => {
    setId(state.id);
    setName(state.name);
    setCountryId(state.countryId.toString());
  };

  const handleDelete = (stateId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it",
    }).then((result) => {
      if (result.isConfirmed) {
        setStates(states.filter((s) => s.id !== stateId));
        toast("success", "State deleted");
      }
    });
  };

  const resetForm = () => {
    setId(0);
    setName("");
    setCountryId("");
  };

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">
            <i className="bi bi-geo-alt-fill me-2"></i> Manage States
          </h4>
        </div>
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">State Name</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="bi bi-flag"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter State Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label">Country</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="bi bi-globe2"></i>
                </span>
                <select
                  className="form-select"
                  value={countryId}
                  onChange={(e) => setCountryId(e.target.value)}
                >
                  <option value="">Select Country</option>
                  {countries.map((country) => (
                    <option key={country.id} value={country.id}>
                      {country.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <button className="btn btn-success me-2" onClick={handleSave}>
              <i className="bi bi-check-circle me-1"></i>
              {id === 0 ? "Add State" : "Update State"}
            </button>
            {id !== 0 && (
              <button className="btn btn-secondary" onClick={resetForm}>
                <i className="bi bi-x-circle me-1"></i> Cancel
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="card shadow mt-4">
        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">
            <i className="bi bi-list-ul me-2"></i> States List
          </h5>
        </div>
        <div className="card-body p-0">
          <table className="table table-hover table-bordered mb-0">
            <thead className="table-secondary">
              <tr>
                <th>Id</th>
                <th>State Name</th>
                <th>Country</th>
                <th className="text-center" style={{ width: "180px" }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {states.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center text-muted py-3">
                    No states available
                  </td>
                </tr>
              ) : (
                states.map((state) => (
                  <tr key={state.id}>
                    <td>{state.id}</td>
                    <td>{state.name}</td>
                    <td>
                      {countries.find((c) => c.id === state.countryId)?.name ||
                        ""}
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => handleEdit(state)}
                      >
                        <i className="bi bi-pencil-square"></i> Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(state.id)}
                      >
                        <i className="bi bi-trash"></i> Delete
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
  );
}

export default StateStatic;
