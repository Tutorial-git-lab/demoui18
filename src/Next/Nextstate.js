import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaLink, FaCode, FaCheckCircle } from "react-icons/fa";
import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function Nextstate() {
  const preStyle = {
    backgroundColor: "#f1f3f5",
    fontFamily: "monospace",
    fontSize: "0.95rem",
    border: "1px solid #dee2e6",
    padding: "15px",
    borderRadius: "5px",
    overflowX: "auto",
    whiteSpace: "pre",
  };

  const renderCard = (icon, title, content) => (
    <div className="card mb-4 shadow-sm">
      <div className="card-header bg-primary text-white d-flex align-items-center">
        {icon} <span className="ms-2">{title}</span>
      </div>
      <div className="card-body">
        <pre style={preStyle}>{content}</pre>
      </div>
    </div>
  );

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h1 className="text-center text-primary fw-bold mb-5">
          Dropdown - Next.js
        </h1>

        {renderCard(
          <FaBook />,
          "Step 1: State and Base URL",
          `const [countries, setCountries] = useState([]);
const [states, setStates] = useState([]);
const [id, setId] = useState(0);
const [name, setName] = useState("");
const [countryId, setCountryId] = useState("");
const [loading, setLoading] = useState(false);

const stateUrl = \`\${process.env.NEXT_PUBLIC_BASE_URL}/States\`;
const countryUrl = \`\${process.env.NEXT_PUBLIC_BASE_URL}/Countries\`;`
        )}

        {renderCard(
          <FaLink />,
          "Step 2: Load States and Countries from API",
          `useEffect(() => {
  loadStates();
  loadCountries();
}, []);

const loadStates = async () => {
  try {
    setLoading(true);
    const res = await axios.get(stateUrl);
    setStates(res.data);
  } catch {
    toast("error", "Failed to load states");
  } finally {
    setLoading(false);
  }
};

const loadCountries = async () => {
  try {
    const res = await axios.get(countryUrl);
    setCountries(res.data);
  } catch {
    toast("error", "Failed to load countries");
  }
};`
        )}

        {renderCard(
          <FaCheckCircle />,
          "Step 3: Toast Notifications",
          `const toast = (icon, title) => {
  Swal.fire({
    toast: true,
    position: "top-end",
    icon,
    title,
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true
  });
};`
        )}

        {renderCard(
          <FaCode />,
          "Step 4: Add or Update State",
          `const handleSave = async () => {
  if (!name.trim()) {
    toast("warning", "State name is required");
    return;
  }
  if (!countryId) {
    toast("warning", "Please select a country");
    return;
  }

  const data = { id, name, countryId: parseInt(countryId) };
  setLoading(true);

  try {
    if (id === 0) {
      await axios.post(stateUrl, data);
      toast("success", "State added");
    } else {
      await axios.put(stateUrl, data);
      toast("success", "State updated");
    }
    resetForm();
    loadStates();
  } catch {
    toast("error", id === 0 ? "Failed to add state" : "Failed to update state");
  } finally {
    setLoading(false);
  }
};`
        )}

        {renderCard(
          <FaBook />,
          "Step 5: Edit State",
          `const handleEdit = (state) => {
  setId(state.id);
  setName(state.name);
  setCountryId(state.countryId.toString());
};`
        )}

        {renderCard(
          <FaLink />,
          "Step 6: Delete State",
          `const handleDelete = (stateId) => {
  Swal.fire({
    title: "Delete this state?",
    text: "This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it"
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        setLoading(true);
        await axios.delete(\`\${stateUrl}/\${stateId}\`);
        toast("success", "State deleted");
        loadStates();
      } catch {
        toast("error", "Failed to delete state");
      } finally {
        setLoading(false);
      }
    }
  });
};`
        )}

        {renderCard(
          <FaCheckCircle />,
          "Step 7: Reset Form",
          `const resetForm = () => {
  setId(0);
  setName("");
  setCountryId("");
};`
        )}

        {renderCard(
          <FaCode />,
          "Step 8: JSX Form & Table",
          `<div className="mb-3">
  <input type="text" className="form-control mb-2" placeholder="Enter State Name" value={name} onChange={e => setName(e.target.value)} />

  <select className="form-select mb-2" value={countryId} onChange={e => setCountryId(e.target.value)}>
    <option value="">Select Country</option>
    {countries.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
  </select>

  <button className="btn btn-primary me-2" onClick={handleSave}>{id === 0 ? "Add State" : "Update State"}</button>
  <button className="btn btn-secondary" onClick={resetForm}>Reset</button>
</div>

<table className="table table-bordered table-striped">
  <thead className="table-light">
    <tr>
      <th>Id</th>
      <th>State Name</th>
      <th>Country</th>
      <th style={{ width: "150px" }}>Actions</th>
    </tr>
  </thead>
  <tbody>
    {states.length > 0 ? (
      states.map(s => (
        <tr key={s.id}>
          <td>{s.id}</td>
          <td>{s.name}</td>
          <td>{countries.find(c => c.id === s.countryId)?.name || ""}</td>
          <td>
            <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(s)}>Edit</button>
            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s.id)}>Delete</button>
          </td>
        </tr>
      ))
    ) : (
      <tr>
        <td colSpan="4" className="text-center">No states found.</td>
      </tr>
    )}
  </tbody>
</table>`
        )}

        {renderCard(
          <FaBook />,
          "Step 9: Summary",
          `✅ Full CRUD operations with Axios (GET, POST, PUT, DELETE)
🟡 SweetAlert2 used for toast notifications and delete confirmation
📝 Form handling with controlled components
📋 Dynamic table rendering of states with Edit & Delete actions
⚡ State is linked to a country via dropdown selection`
        )}
      </div>
    </div>
  );
}
