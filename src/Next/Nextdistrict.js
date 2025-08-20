import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaLink, FaCode, FaCheckCircle } from "react-icons/fa";
import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function Nextdistrict() {
  const [districts, setDistricts] = useState([]);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [id, setId] = useState(0);
  const [name, setName] = useState("");
  const [countryId, setCountryId] = useState(0);
  const [stateId, setStateId] = useState(0);

  const baseUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/Districts`;
  const countryUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/Countries`;
  const stateUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/States`;

  // Load Data
  useEffect(() => {
    loadCountries();
    loadStates();
    loadDistricts();
  }, []);

  const loadCountries = () =>
    axios.get(countryUrl).then((res) => setCountries(res.data));
  const loadStates = () =>
    axios.get(stateUrl).then((res) => setStates(res.data));
  const loadDistricts = () =>
    axios.get(baseUrl).then((res) => setDistricts(res.data));

  // Save District
  const handleSave = () => {
    if (name.trim() === "" || countryId === 0 || stateId === 0) {
      Swal.fire("Validation Error", "All fields are required", "warning");
      return;
    }
    const data = {
      id,
      name,
      countryId: parseInt(countryId),
      stateId: parseInt(stateId),
    };

    if (id === 0) {
      axios
        .post(baseUrl, data)
        .then(() => {
          Swal.fire("Success", "District added successfully!", "success");
          resetForm();
          loadDistricts();
        })
        .catch(() => Swal.fire("Error", "Failed to add district", "error"));
    } else {
      axios
        .put(baseUrl, data)
        .then(() => {
          Swal.fire("Success", "District updated successfully!", "success");
          resetForm();
          loadDistricts();
        })
        .catch(() => Swal.fire("Error", "Failed to update district", "error"));
    }
  };

  // Edit
  const handleEdit = (district) => {
    setId(district.id);
    setName(district.name);
    setCountryId(district.countryId);
    setStateId(district.stateId);
  };

  // Delete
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
        axios
          .delete(`${baseUrl}/${districtId}`)
          .then(() => {
            Swal.fire("Deleted!", "District has been deleted.", "success");
            loadDistricts();
          })
          .catch(() =>
            Swal.fire("Error", "Failed to delete district", "error")
          );
      }
    });
  };

  // Reset
  const resetForm = () => {
    setId(0);
    setName("");
    setCountryId(0);
    setStateId(0);
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container bg-white p-4 rounded shadow">
        <h1 className="fw-bold mb-4 text-primary text-center">
          <FaBook className="me-2" />
          Cascading Dropdown - Next.js
        </h1>

        {/* Form */}
        <div className="card mb-4">
          <div className="card-header bg-primary text-white fw-bold">
            <FaCode className="me-2" />
            {id === 0 ? "Add New District" : "Update District"}
          </div>
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Country</label>
                <select
                  className="form-select"
                  value={countryId}
                  onChange={(e) => {
                    setCountryId(parseInt(e.target.value));
                    setStateId(0);
                  }}
                >
                  <option value={0}>Select Country</option>
                  {countries.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">State</label>
                <select
                  className="form-select"
                  value={stateId}
                  onChange={(e) => setStateId(parseInt(e.target.value))}
                  disabled={countryId === 0}
                >
                  <option value={0}>Select State</option>
                  {states
                    .filter((s) => s.countryId === countryId)
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">District Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter District Name"
                />
              </div>
            </div>

            <div className="mt-4 d-flex gap-2">
              <button className="btn btn-success" onClick={handleSave}>
                {id === 0 ? "Add District" : "Update District"}
              </button>
              <button className="btn btn-secondary" onClick={resetForm}>
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card">
          <div className="card-header bg-info text-white fw-bold">
            <FaLink className="me-2" /> Districts List
          </div>
          <div className="card-body table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead className="table-primary">
                <tr>
                  <th>Id</th>
                  <th>Country</th>
                  <th>State</th>
                  <th>District</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {districts.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-muted">
                      No districts found.
                    </td>
                  </tr>
                )}
                {districts.map((d) => (
                  <tr key={d.id}>
                    <td>{d.id}</td>
                    <td>{countries.find((c) => c.id === d.countryId)?.name}</td>
                    <td>{states.find((s) => s.id === d.stateId)?.name}</td>
                    <td>{d.name}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => handleEdit(d)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(d.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary */}
        <div className="alert alert-light border mt-4">
          <h5>
            <FaCheckCircle className="text-success me-2" /> Summary
          </h5>
          <ul>
            <li>✅ Full CRUD operations with Axios (GET, POST, PUT, DELETE)</li>
            <li>
              🟡 SweetAlert2 used for notifications and delete confirmation
            </li>
            <li>📝 Form handling with controlled components</li>
            <li>
              📋 Dynamic table rendering of districts with Edit & Delete actions
            </li>
            <li>⚡ State dropdown dynamically filtered by selected country</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
