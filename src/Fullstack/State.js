import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function State() {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [id, setId] = useState(0);
  const [name, setName] = useState("");
  const [countryId, setCountryId] = useState("");
  const [showForm, setShowForm] = useState(false);

  const stateUrl = `${process.env.REACT_APP_BASE_URL}/States`;
  const countryUrl = `${process.env.REACT_APP_BASE_URL}/Countries`;

  useEffect(() => {
    loadStates();
    loadCountries();
  }, []);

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

  const loadStates = async () => {
    const res = await axios.get(stateUrl);
    setStates(res.data);
  };

  const loadCountries = async () => {
    const res = await axios.get(countryUrl);
    setCountries(res.data);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      toast("warning", "State name is required");
      return;
    }
    if (!countryId) {
      toast("warning", "Please select a country");
      return;
    }

    const data = { id, name, countryId: parseInt(countryId) };

    if (id === 0) {
      await axios.post(stateUrl, data);
      toast("success", "State added");
    } else {
      await axios.put(stateUrl, data);
      toast("success", "State updated");
    }

    resetForm();
    loadStates();
  };

  const handleEdit = (state) => {
    setId(state.id);
    setName(state.name);
    setCountryId(state.countryId.toString());
    setShowForm(true);
  };

  const handleDelete = (stateId) => {
    Swal.fire({
      title: "Delete this state?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await axios.delete(`${stateUrl}/${stateId}`);
        toast("success", "State deleted");
        loadStates();
      }
    });
  };

  const resetForm = () => {
    setId(0);
    setName("");
    setCountryId("");
    setShowForm(false);
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-header d-flex justify-content-between align-items-center bg-primary text-white">
          <h4 className="mb-0">Manage States</h4>
          <button
            className="btn btn-light btn-sm"
            onClick={() => setShowForm(true)}
          >
            <i className="bi bi-plus-circle"></i> Add State
          </button>
        </div>
        <div className="card-body">
          {/* Modal Form */}
          {showForm && (
            <div
              className="modal d-block"
              style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
            >
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content p-3">
                  <div className="modal-header">
                    <h5 className="modal-title">
                      {id ? "Edit State" : "Add New State"}
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={resetForm}
                    ></button>
                  </div>
                  <div className="modal-body">
                    <div className="mb-3">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter State Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="mb-3">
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
                    <div className="d-flex justify-content-center">
                      <button className="btn btn-primary" onClick={handleSave}>
                        <i className="bi bi-save"></i> {id ? "Update" : "Save"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Table */}
          <div className="table-responsive mt-4">
            <table className="table table-bordered table-striped align-middle">
              <thead className="table-light">
                <tr>
                  <th>Id</th>
                  <th>State Name</th>
                  <th>Country</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {states.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center text-muted">
                      No states found
                    </td>
                  </tr>
                )}
                {states.map((state) => (
                  <tr key={state.id}>
                    <td>{state.id}</td>
                    <td>{state.name}</td>
                    <td>
                      {countries.find((c) => c.id === state.countryId)?.name ||
                        ""}
                    </td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(state)}
                      >
                        <i className="bi bi-pencil-square"></i> Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(state.id)}
                      >
                        <i className="bi bi-trash"></i> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default State;
