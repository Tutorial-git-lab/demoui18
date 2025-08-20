import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";

function Country() {
  const [countries, setCountries] = useState([]);
  const [id, setId] = useState(0);
  const [name, setName] = useState("");

  const baseUrl = `${process.env.REACT_APP_BASE_URL}/Countries`;

  useEffect(() => {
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

  const loadCountries = async () => {
    const res = await axios.get(baseUrl);
    setCountries(res.data);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      toast("warning", "Country name is required");
      return;
    }

    const data = { id, name };

    if (id === 0) {
      await axios.post(baseUrl, data);
      toast("success", "Country added");
    } else {
      await axios.put(baseUrl, data);
      toast("success", "Country updated");
    }
    resetForm();
    loadCountries();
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
    }).then(async (result) => {
      if (result.isConfirmed) {
        await axios.delete(`${baseUrl}/${countryId}`);
        toast("success", "Country deleted");
        loadCountries();
      }
    });
  };

  const resetForm = () => {
    setId(0);
    setName("");
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-primary">Manage Countries</h2>

      {/* Input Card */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3 align-items-center">
            <div className="col-md-8">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Country Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <button className="btn btn-success me-2" onClick={handleSave}>
                {id !== 0 ? "Update Country" : "Add Country"}
              </button>
              <button className="btn btn-secondary" onClick={resetForm}>
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Countries Table */}
      <div className="card shadow-sm">
        <div className="card-body table-responsive">
          <table className="table table-bordered table-striped align-middle">
            <thead className="table-dark">
              <tr>
                <th style={{ width: "10%" }}>ID</th>
                <th>Name</th>
                <th style={{ width: "25%" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {countries.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.name}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(c)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(c.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {countries.length === 0 && (
                <tr>
                  <td colSpan="3" className="text-center text-muted">
                    No countries available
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

export default Country;
