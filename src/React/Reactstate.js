import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaLink, FaCode, FaCheckCircle } from "react-icons/fa";

function Reactstate() {
  const steps = [
    {
      icon: <FaBook className="me-2 text-primary" />,
      title: "Step 1: State and Base URL",
      code: `const [countries, setCountries] = useState([]);
const [states, setStates] = useState([]);
const [id, setId] = useState(0);
const [name, setName] = useState("");
const [countryId, setCountryId] = useState("");

const stateUrl = \`\${process.env.REACT_APP_BASE_URL}/States\`;
const countryUrl = \`\${process.env.REACT_APP_BASE_URL}/Countries\`;`,
    },
    {
      icon: <FaLink className="me-2 text-warning" />,
      title: "Step 2: Load States and Countries from API",
      code: `useEffect(() => {
  loadStates();
  loadCountries();
}, []);

const loadStates = async () => {
  const res = await axios.get(stateUrl);
  setStates(res.data);
};

const loadCountries = async () => {
  const res = await axios.get(countryUrl);
  setCountries(res.data);
};`,
    },
    {
      icon: <FaCheckCircle className="me-2 text-success" />,
      title: "Step 3: Toast Notifications",
      code: `const toast = (icon, title) => {
  Swal.fire({
    toast: true,
    position: "top-end",
    icon,
    title,
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true
  });
};`,
    },
    {
      icon: <FaCode className="me-2 text-danger" />,
      title: "Step 4: Add or Update State",
      code: `const handleSave = async () => {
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
};`,
    },
    {
      icon: <FaBook className="me-2 text-primary" />,
      title: "Step 5: Edit State",
      code: `const handleEdit = (state) => {
  setId(state.id);
  setName(state.name);
  setCountryId(state.countryId.toString());
};`,
    },
    {
      icon: <FaLink className="me-2 text-warning" />,
      title: "Step 6: Delete State",
      code: `const handleDelete = (stateId) => {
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
      await axios.delete(\`\${stateUrl}/\${stateId}\`);
      toast("success", "State deleted");
      loadStates();
    }
  });
};`,
    },
    {
      icon: <FaCheckCircle className="me-2 text-success" />,
      title: "Step 7: Reset Form",
      code: `const resetForm = () => {
  setId(0);
  setName("");
  setCountryId("");
};`,
    },
    {
      icon: <FaCode className="me-2 text-danger" />,
      title: "Step 8: JSX Form & Table",
      code: `<div className="mb-3">
  <input type="text" value={name} onChange={e => setName(e.target.value)} className="form-control mb-2"/>
  <select value={countryId} onChange={e => setCountryId(e.target.value)} className="form-select mb-2">
    <option value="">Select Country</option>
    {countries.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
  </select>
  <button className="btn btn-primary me-2" onClick={handleSave}>Save State</button>
</div>

<table className="table table-bordered table-striped">
  <thead className="table-light">
    <tr>
      <th>Id</th>
      <th>State Name</th>
      <th>Country</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody>
    {states.map(s => (
      <tr key={s.id}>
        <td>{s.id}</td>
        <td>{s.name}</td>
        <td>{countries.find(c => c.id === s.countryId)?.name || ""}</td>
        <td>
          <button className="btn btn-sm btn-info me-2" onClick={() => handleEdit(s)}>Edit</button>
          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(s.id)}>Delete</button>
        </td>
      </tr>
    ))}
  </tbody>
</table>`,
    },
  ];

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

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h1 className="text-primary fw-bold text-center mb-5">
          Dropdown - React
        </h1>

        {steps.map((step, idx) => (
          <div key={idx} className="card mb-4 shadow-sm">
            <div className="card-header d-flex align-items-center">
              {step.icon}
              <strong>{step.title}</strong>
            </div>
            <div className="card-body">
              <pre style={preStyle}>
                <code>{step.code}</code>
              </pre>
            </div>
          </div>
        ))}

        <div className="card shadow-sm">
          <div className="card-header d-flex align-items-center">
            <FaBook className="me-2 text-primary" />
            <strong>Step 9: Summary</strong>
          </div>
          <div className="card-body">
            <ul style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
              <li>
                ✅ Full CRUD operations with Axios (GET, POST, PUT, DELETE)
              </li>
              <li>
                🟡 SweetAlert2 used for toast notifications and delete
                confirmation
              </li>
              <li>📝 Form handling with controlled components</li>
              <li>
                📋 Dynamic table rendering of states with Edit & Delete actions
              </li>
              <li>⚡ State is linked to a country via dropdown selection</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reactstate;
