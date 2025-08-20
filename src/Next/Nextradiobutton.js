import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaLink, FaCode, FaCheckCircle } from "react-icons/fa";
import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function Nextradiobutton() {
  const [students, setStudents] = useState([]);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [id, setId] = useState(0);
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [genderId, setGenderId] = useState(0);
  const genders = [
    { id: 1, name: "Male" },
    { id: 2, name: "Female" },
    { id: 3, name: "Other" },
  ];
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  useEffect(() => {
    loadStudents();
    loadCountries();
    loadStates();
    loadDistricts();
  }, []);

  const loadStudents = async () => {
    const res = await axios.get(`${baseUrl}/students`);
    setStudents(res.data);
  };
  const loadCountries = async () => {
    const res = await axios.get(`${baseUrl}/countries`);
    setCountries(res.data);
  };
  const loadStates = async () => {
    const res = await axios.get(`${baseUrl}/states`);
    setStates(res.data);
  };
  const loadDistricts = async () => {
    const res = await axios.get(`${baseUrl}/districts`);
    setDistricts(res.data);
  };
  const resetForm = () => {
    setId(0);
    setFirstName("");
    setMiddleName("");
    setLastName("");
    setAddress("");
    setEmail("");
    setMobile("");
    setCountryId("");
    setStateId("");
    setDistrictId("");
    setGenderId(0);
  };
  const handleEdit = (std) => {
    setId(std.id);
    setFirstName(std.firstName);
    setMiddleName(std.middleName);
    setLastName(std.lastName);
    setAddress(std.address);
    setEmail(std.email);
    setMobile(std.mobile);
    setCountryId(std.countryId);
    setStateId(std.stateId);
    setDistrictId(std.districtId);
    setGenderId(std.genderId || 0);
  };
  const handleDelete = (studentId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await axios.delete(`${baseUrl}/students/${studentId}`);
        loadStudents();
        Swal.fire("Deleted!", "Student has been deleted.", "success");
      }
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      id,
      firstName,
      middleName,
      lastName,
      address,
      email,
      mobile,
      countryId: countryId ? Number(countryId) : null,
      stateId: stateId ? Number(stateId) : null,
      districtId: districtId ? Number(districtId) : null,
      genderId: genderId ? Number(genderId) : null,
    };

    if (id > 0) {
      await axios.put(`${baseUrl}/students`, payload);
      Swal.fire("Updated!", "Student record has been updated.", "success");
    } else {
      await axios.post(`${baseUrl}/students`, payload);
      Swal.fire("Added!", "New student has been added.", "success");
    }

    resetForm();
    loadStudents();
  };

  const renderCard = (icon, title, children) => (
    <div className="card mb-4 shadow-sm">
      <div className="card-header bg-primary text-white d-flex align-items-center">
        {icon} <span className="ms-2">{title}</span>
      </div>
      <div className="card-body">{children}</div>
    </div>
  );

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h1 className="text-center text-primary fw-bold mb-5">
          Radio Button - Next.js
        </h1>

        {/* Step 1: State */}
        {renderCard(
          <FaBook />,
          "Step 1: State and Base URL",
          <pre style={preStyle}>{`// All useState declarations & baseUrl`}</pre>
        )}

        {/* Step 2: Load Data */}
        {renderCard(
          <FaLink />,
          "Step 2: Load Data from APIs",
          <pre style={preStyle}>{`// useEffect & axios GET calls`}</pre>
        )}

        {/* Step 3: Toast Notifications */}
        {renderCard(
          <FaCheckCircle />,
          "Step 3: Toast Notifications",
          <pre style={preStyle}>{`// Swal toast setup`}</pre>
        )}

        {/* Step 4: Add / Update Student */}
        {renderCard(
          <FaCode />,
          "Step 4: Add or Update Student",
          <pre style={preStyle}>{`// handleSubmit function`}</pre>
        )}

        {/* Step 7: Form */}
        {renderCard(
          <FaCode />,
          "Step 7: Student Form & Table",
          <form onSubmit={handleSubmit} className="mb-4">
            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Middle Name"
                  value={middleName}
                  onChange={(e) => setMiddleName(e.target.value)}
                />
              </div>
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Mobile"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <select
                  className="form-select"
                  value={countryId}
                  onChange={(e) => setCountryId(e.target.value)}
                >
                  <option value="">Select Country</option>
                  {countries.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-4">
                <select
                  className="form-select"
                  value={stateId}
                  onChange={(e) => setStateId(e.target.value)}
                >
                  <option value="">Select State</option>
                  {states.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-4">
                <select
                  className="form-select"
                  value={districtId}
                  onChange={(e) => setDistrictId(e.target.value)}
                >
                  <option value="">Select District</option>
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mb-3">
              {genders.map((g) => (
                <div className="form-check form-check-inline" key={g.id}>
                  <input
                    className="form-check-input"
                    type="radio"
                    name="gender"
                    value={g.id}
                    checked={genderId === g.id}
                    onChange={(e) => setGenderId(Number(e.target.value))}
                  />
                  <label className="form-check-label">{g.name}</label>
                </div>
              ))}
            </div>

            <button type="submit" className="btn btn-success me-2">
              {id > 0 ? "Update Student" : "Add Student"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetForm}
            >
              Cancel
            </button>
          </form>
        )}

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-primary">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Country</th>
                <th>State</th>
                <th>District</th>
                <th>Gender</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((std) => (
                <tr key={std.id}>
                  <td>{`${std.firstName} ${std.middleName || ""} ${
                    std.lastName
                  }`}</td>
                  <td>{std.email}</td>
                  <td>{countries.find((c) => c.id === std.countryId)?.name}</td>
                  <td>{states.find((s) => s.id === std.stateId)?.name}</td>
                  <td>
                    {districts.find((d) => d.id === std.districtId)?.name}
                  </td>
                  <td>{genders.find((g) => g.id === std.genderId)?.name}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(std)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(std.id)}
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
    </div>
  );
}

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
