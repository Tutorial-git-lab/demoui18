"use client";

import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaBook,
  FaLink,
  FaCode,
  FaSearch,
  FaCheckCircle,
} from "react-icons/fa";

function Nextsearching() {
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
          Searching - Next.js
        </h1>

        {renderCard(
          <FaBook />,
          "Step 1: State Management",
          `const [students, setStudents] = useState([]);
const [countries, setCountries] = useState([]);
const [states, setStates] = useState([]);
const [districts, setDistricts] = useState([]);
const [searchTerm, setSearchTerm] = useState("");
const [showForm, setShowForm] = useState(false);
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
const genders = [{ id: 1, name: "Male" }, { id: 2, name: "Female" }, { id: 3, name: "Other" }];
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;`
        )}

        {renderCard(
          <FaLink />,
          "Step 2: Load Students, Countries, States, Districts",
          `useEffect(() => {
  loadStudents();
  loadCountries();
  loadStates();
  loadDistricts();
}, []);

const loadStudents = async () => { ... };
const loadCountries = async () => { ... };
const loadStates = async () => { ... };
const loadDistricts = async () => { ... };`
        )}

        {renderCard(
          <FaCheckCircle />,
          "Step 3: Reset Form",
          `const resetForm = () => {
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
  setShowForm(false);
};`
        )}

        {renderCard(
          <FaCode />,
          "Step 4: Add or Update Student",
          `const handleSubmit = async (e) => {
  e.preventDefault();
  const payload = {
    id, firstName, middleName, lastName,
    address, email, mobile,
    countryId: countryId ? Number(countryId) : null,
    stateId: stateId ? Number(stateId) : null,
    districtId: districtId ? Number(districtId) : null,
    genderId: genderId ? Number(genderId) : null,
  };
  if (id && id > 0) {
    await axios.put(\`\${baseUrl}/students\`, payload);
    Swal.fire("Updated!", "Student record has been updated.", "success");
  } else {
    await axios.post(\`\${baseUrl}/students\`, payload);
    Swal.fire("Added!", "New student has been added.", "success");
  }
  resetForm();
  loadStudents();
};`
        )}

        {renderCard(
          <FaBook />,
          "Step 5: Edit Student",
          `const handleEdit = (std) => {
  setId(std.id);
  setFirstName(std.firstName || "");
  setMiddleName(std.middleName || "");
  setLastName(std.lastName || "");
  setAddress(std.address || "");
  setEmail(std.email || "");
  setMobile(std.mobile || "");
  setCountryId(std.countryId || "");
  setStateId(std.stateId || "");
  setDistrictId(std.districtId || "");
  setGenderId(std.genderId || 0);
  setShowForm(true);
};`
        )}

        {renderCard(
          <FaLink />,
          "Step 6: Delete Student",
          `const handleDelete = (studentId) => {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  }).then(async (result) => {
    if (result.isConfirmed) {
      await axios.delete(\`\${baseUrl}/students/\${studentId}\`);
      Swal.fire("Deleted!", "Student has been deleted.", "success");
      loadStudents();
    }
  });
};`
        )}

        {renderCard(
          <FaSearch />,
          "Step 7: Search Students",
          `const handleSearch = async (e) => {
  e.preventDefault();
  if (!searchTerm.trim()) {
    loadStudents();
    return;
  }
  const res = await axios.get(\`\${baseUrl}/students/search?query=\${searchTerm}\`);
  setStudents(res.data);
};`
        )}

        {renderCard(
          <FaCode />,
          "Step 8: Form JSX (Modal Popup)",
          `{showForm && (
  <div className="modal d-block">
    <form onSubmit={handleSubmit}>
      <!-- Inputs and selects same as React version -->
      <!-- Save / Cancel Buttons -->
    </form>
  </div>
)}`
        )}

        {renderCard(
          <FaCode />,
          "Step 9: Students Table JSX",
          `<table className="table table-bordered table-striped">
  <thead>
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
    {students.map(std => (
      <tr key={std.id}>
        <td>{\`\${std.firstName} \${std.middleName || ""} \${std.lastName}\`}</td>
        <td>{std.email}</td>
        <td>{countries.find(c => c.id === std.countryId)?.name}</td>
        <td>{states.find(s => s.id === std.stateId)?.name}</td>
        <td>{districts.find(d => d.id === std.districtId)?.name}</td>
        <td>{genders.find(g => g.id === std.genderId)?.name}</td>
        <td>
          <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(std)}>Edit</button>
          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(std.id)}>Delete</button>
        </td>
      </tr>
    ))}
  </tbody>
</table>`
        )}

        {renderCard(
          <FaBook />,
          "Step 10: Summary",
          `✅ CRUD operations with Axios
🔎 Search students by multiple fields
📝 Form handling with controlled components
⚡ Modal popup for Add/Edit
🔔 SweetAlert2 for notifications`
        )}
      </div>
    </div>
  );
}

export default Nextsearching;
