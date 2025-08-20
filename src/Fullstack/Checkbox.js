import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";

function Checkbox() {
  const [employees, setEmployees] = useState([]);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [languages, setLanguages] = useState([]);

  const genders = [
    { id: 1, name: "Male" },
    { id: 2, name: "Female" },
    { id: 3, name: "Other" },
  ];

  const [id, setId] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [genderId, setGenderId] = useState("");
  const [selectedLanguages, setSelectedLanguages] = useState([]);

  const baseUrl = `${process.env.REACT_APP_BASE_URL}/Employees`;
  const coutryUrl = `${process.env.REACT_APP_BASE_URL}/Countries`;
  const stateUrl = `${process.env.REACT_APP_BASE_URL}/States`;
  const districtUrl = `${process.env.REACT_APP_BASE_URL}/Districts`;
  const languageUrl = `${process.env.REACT_APP_BASE_URL}/Languages`;

  useEffect(() => {
    loadEmployees();
    axios.get(coutryUrl).then((res) => setCountries(res.data));
    axios.get(stateUrl).then((res) => setStates(res.data));
    axios.get(districtUrl).then((res) => setDistricts(res.data));
    axios.get(languageUrl).then((res) => setLanguages(res.data));
  }, []);

  const loadEmployees = () =>
    axios.get(baseUrl).then((res) => setEmployees(res.data));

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name,
      email,
      mobile,
      countryId: countryId ? Number(countryId) : null,
      stateId: stateId ? Number(stateId) : null,
      districtId: districtId ? Number(districtId) : null,
      genderId: genderId ? Number(genderId) : null,
      languages: selectedLanguages,
    };
    if (id !== null) {
      await axios.put(baseUrl, { ...payload, id });
      Swal.fire("Updated!", "Employee updated successfully.", "success");
    } else {
      await axios.post(baseUrl, payload);
      Swal.fire("Added!", "Employee added successfully.", "success");
    }
    resetForm();
    loadEmployees();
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
  };

  const handleDelete = async (empId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will permanently delete the employee.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await axios.delete(`${baseUrl}/${empId}`);
        loadEmployees();
        Swal.fire("Deleted!", "Employee has been deleted.", "success");
      }
    });
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-primary">Employee Management</h2>

      {/* Employee Form */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-4">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Mobile"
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
                    <div className="form-check form-check-inline" key={g.id}>
                      <input
                        className="form-check-input"
                        type="radio"
                        name="gender"
                        value={g.id}
                        checked={Number(genderId) === g.id}
                        onChange={(e) => setGenderId(e.target.value)}
                      />
                      <label className="form-check-label">{g.name}</label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-md-4">
                <label className="form-label">Languages</label>
                <div>
                  {languages.map((lang) => (
                    <div className="form-check form-check-inline" key={lang.id}>
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={selectedLanguages.includes(lang.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedLanguages([
                              ...selectedLanguages,
                              lang.id,
                            ]);
                          } else {
                            setSelectedLanguages(
                              selectedLanguages.filter((l) => l !== lang.id)
                            );
                          }
                        }}
                      />
                      <label className="form-check-label">{lang.name}</label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary mt-3">
              {id !== null ? "Update Employee" : "Add Employee"}
            </button>
            <button
              type="button"
              className="btn btn-secondary mt-3 ms-2"
              onClick={resetForm}
            >
              Reset
            </button>
          </form>
        </div>
      </div>

      {/* Employee Table */}
      <div className="card shadow-sm">
        <div className="card-body table-responsive">
          <table className="table table-bordered table-striped align-middle">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Country</th>
                <th>State</th>
                <th>District</th>
                <th>Gender</th>
                <th>Languages</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{countries.find((c) => c.id === emp.countryId)?.name}</td>
                  <td>{states.find((s) => s.id === emp.stateId)?.name}</td>
                  <td>
                    {districts.find((d) => d.id === emp.districtId)?.name}
                  </td>
                  <td>{genders.find((g) => g.id === emp.genderId)?.name}</td>
                  <td>
                    {(emp.languages || [])
                      .map(
                        (lang) =>
                          languages.find((l) => l.id === lang.languageId)?.name
                      )
                      .join(", ")}
                  </td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(emp)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(emp.id)}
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

export default Checkbox;
