import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaCheckCircle, FaCode } from "react-icons/fa";
import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import Select, { components } from "react-select";

function Reactmultiselectdropdown() {
  const [employees, setEmployees] = useState([]);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [genders] = useState([
    { id: 1, name: "Male" },
    { id: 2, name: "Female" },
    { id: 3, name: "Other" },
  ]);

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

  const loadEmployees = () => {
    axios.get(baseUrl).then((res) => setEmployees(res.data));
  };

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
      languages: selectedLanguages.map((lang) => lang.value),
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
    setEmail(emp.email || "");
    setMobile(emp.mobile || "");
    setCountryId(emp.countryId || "");
    setStateId(emp.stateId || "");
    setDistrictId(emp.districtId || "");
    setGenderId(emp.genderId || "");

    const preselected = (emp.languages || [])
      .map((l) => {
        const lang = languages.find((lang) => lang.id === l.languageId);
        return lang ? { value: lang.id, label: lang.name } : null;
      })
      .filter(Boolean);

    setSelectedLanguages(preselected);
  };

  const handleDelete = async (empId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      await axios.delete(`${baseUrl}/${empId}`);
      loadEmployees();
      Swal.fire(
        "Deleted!",
        "Employee has been deleted successfully.",
        "success"
      );
    }
  };

  const Option = (props) => (
    <components.Option {...props}>
      <input
        type="checkbox"
        checked={props.isSelected}
        readOnly
        style={{ marginRight: 8 }}
      />
      <label>{props.label}</label>
    </components.Option>
  );

  const sectionHeaderStyle = {
    borderBottom: "2px solid #007bff",
    paddingBottom: "5px",
    marginBottom: "15px",
    fontSize: "1.2rem",
    fontWeight: "bold",
    color: "#007bff",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container bg-white p-5 shadow-sm rounded-4">
        <h1 className="text-primary text-center fw-bold mb-5">
          Multi-Select Dropdown - React
        </h1>

        {/* Form Card */}
        <div className="card mb-4 shadow-sm rounded-3">
          <div style={sectionHeaderStyle}>
            <FaCode /> Employee Form
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row g-3 mb-3">
                <div className="col-md-4">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Mobile</label>
                  <input
                    type="text"
                    className="form-control"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  />
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-md-3">
                  <label className="form-label">Country</label>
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
                <div className="col-md-3">
                  <label className="form-label">State</label>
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
                <div className="col-md-3">
                  <label className="form-label">District</label>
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
                <div className="col-md-3">
                  <label className="form-label d-block">Gender</label>
                  {genders.map((g) => (
                    <div className="form-check form-check-inline" key={g.id}>
                      <input
                        className="form-check-input"
                        type="radio"
                        name="gender"
                        value={g.id}
                        checked={genderId == g.id}
                        onChange={(e) => setGenderId(e.target.value)}
                      />
                      <label className="form-check-label">{g.name}</label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Languages</label>
                <Select
                  options={languages.map((lang) => ({
                    value: lang.id,
                    label: lang.name,
                  }))}
                  isMulti
                  closeMenuOnSelect={false}
                  hideSelectedOptions={false}
                  components={{ Option }}
                  onChange={setSelectedLanguages}
                  value={selectedLanguages}
                  placeholder="Select Languages"
                />
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button type="submit" className="btn btn-primary">
                  {id !== null ? "Update Employee" : "Add Employee"}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={resetForm}
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Employee Table */}
        <div className="card shadow-sm rounded-3">
          <div style={sectionHeaderStyle}>
            <FaBook /> Employees List
          </div>
          <div className="card-body table-responsive">
            <table className="table table-bordered table-striped table-hover">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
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
                    <td>{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.mobile}</td>
                    <td>{emp.country?.name}</td>
                    <td>{emp.state?.name}</td>
                    <td>{emp.district?.name}</td>
                    <td>{emp.gender?.name}</td>
                    <td>{emp.languages?.map((l) => l.name).join(", ")}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-warning me-1"
                        onClick={() => handleEdit(emp)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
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
    </div>
  );
}

export default Reactmultiselectdropdown;
