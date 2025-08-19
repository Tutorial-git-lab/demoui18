import { useState } from "react";
import Swal from "sweetalert2";
import { FaEdit, FaTrash, FaUserPlus } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

function CheckboxStatic() {
  // Static Data
  const countries = [
    { id: 1, name: "India" },
    { id: 2, name: "USA" },
    { id: 3, name: "UK" },
  ];

  const states = [
    { id: 1, name: "Maharashtra" },
    { id: 2, name: "California" },
    { id: 3, name: "London" },
  ];

  const districts = [
    { id: 1, name: "Pune" },
    { id: 2, name: "Los Angeles" },
    { id: 3, name: "Westminster" },
  ];

  const languages = [
    { id: 1, name: "English" },
    { id: 2, name: "Hindi" },
    { id: 3, name: "Marathi" },
  ];

  const genders = [
    { id: 1, name: "Male" },
    { id: 2, name: "Female" },
    { id: 3, name: "Other" },
  ];

  // States
  const [employees, setEmployees] = useState([]);
  const [id, setId] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [genderId, setGenderId] = useState("");
  const [selectedLanguages, setSelectedLanguages] = useState([]);

  const resetForm = () => {
    setId(null);
    setName("");
    setEmail("");
    setMobile("");
    setCountryId("");
    setStateId("");
    setDistrictId("");
    setGenderId("");
    setSelectedLanguages([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      id: id ?? Date.now(),
      name,
      email,
      mobile,
      countryId: countryId ? Number(countryId) : null,
      stateId: stateId ? Number(stateId) : null,
      districtId: districtId ? Number(districtId) : null,
      genderId: genderId ? Number(genderId) : null,
      languages: selectedLanguages.map((l) => ({ languageId: l })),
    };

    if (id !== null) {
      setEmployees(employees.map((emp) => (emp.id === id ? payload : emp)));
      Swal.fire("Updated!", "Employee updated successfully.", "success");
    } else {
      setEmployees([...employees, payload]);
      Swal.fire("Added!", "Employee added successfully.", "success");
    }

    resetForm();
  };

  const handleEdit = (emp) => {
    setId(emp.id);
    setName(emp.name);
    setEmail(emp.email);
    setMobile(emp.mobile);
    setCountryId(emp.countryId);
    setStateId(emp.stateId);
    setDistrictId(emp.districtId);
    setGenderId(emp.genderId || "");
    setSelectedLanguages(emp.languages?.map((l) => l.languageId) || []);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (empId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will permanently delete the employee.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        setEmployees(employees.filter((emp) => emp.id !== empId));
        Swal.fire("Deleted!", "Employee has been deleted.", "success");
      }
    });
  };

  return (
    <div className="container my-4">
      <h2 className="mb-4 text-center text-primary fw-bold">
        Employee Management System
      </h2>

      {/* Employee Form */}
      <div className="card shadow p-4 mb-5">
        <h4 className="mb-3 text-secondary">
          <FaUserPlus className="me-2" />
          {id !== null ? "Update Employee" : "Add New Employee"}
        </h4>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="col-md-4">
              <input
                type="email"
                className="form-control"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>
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

            <div className="col-md-4">
              <label className="form-label">Gender</label>
              <div>
                {genders.map((g) => (
                  <label key={g.id} className="me-3">
                    <input
                      type="radio"
                      name="gender"
                      value={g.id}
                      checked={Number(genderId) === g.id}
                      onChange={(e) => setGenderId(e.target.value)}
                    />{" "}
                    {g.name}
                  </label>
                ))}
              </div>
            </div>

            <div className="col-md-8">
              <label className="form-label">Languages</label>
              <div className="d-flex flex-wrap">
                {languages.map((lang) => (
                  <label key={lang.id} className="me-3">
                    <input
                      type="checkbox"
                      checked={selectedLanguages.includes(lang.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedLanguages([...selectedLanguages, lang.id]);
                        } else {
                          setSelectedLanguages(
                            selectedLanguages.filter((l) => l !== lang.id)
                          );
                        }
                      }}
                    />{" "}
                    {lang.name}
                  </label>
                ))}
              </div>
            </div>
          </div>
          <button type="submit" className="btn btn-success mt-3">
            {id !== null ? "Update Employee" : "Add Employee"}
          </button>
          {id !== null && (
            <button
              type="button"
              className="btn btn-secondary mt-3 ms-2"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* Employee Table */}
      <div className="card shadow p-3">
        <h4 className="mb-3 text-secondary">Employee Records</h4>
        <div className="table-responsive">
          <table className="table table-hover table-bordered align-middle">
            <thead className="table-primary">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Country</th>
                <th>State</th>
                <th>District</th>
                <th>Gender</th>
                <th>Languages</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center text-muted">
                    No employees added yet.
                  </td>
                </tr>
              ) : (
                employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>
                      {countries.find((c) => c.id === emp.countryId)?.name}
                    </td>
                    <td>{states.find((s) => s.id === emp.stateId)?.name}</td>
                    <td>
                      {districts.find((d) => d.id === emp.districtId)?.name}
                    </td>
                    <td>{genders.find((g) => g.id === emp.genderId)?.name}</td>
                    <td>
                      {(emp.languages || [])
                        .map(
                          (lang) =>
                            languages.find((l) => l.id === lang.languageId)
                              ?.name
                        )
                        .join(", ")}
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-outline-warning me-2"
                        onClick={() => handleEdit(emp)}
                      >
                        <FaEdit /> Edit
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(emp.id)}
                      >
                        <FaTrash /> Delete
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

export default CheckboxStatic;
