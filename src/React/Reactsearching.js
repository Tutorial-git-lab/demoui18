import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaBook,
  FaLink,
  FaCode,
  FaSearch,
  FaCheckCircle,
} from "react-icons/fa";

function Reactsearching() {
  const steps = [
    {
      icon: <FaBook className="me-2 text-primary" />,
      title: "Step 1: State Management",
      code: `const [students, setStudents] = useState([]);
const [countries, setCountries] = useState([]);
const [states, setStates] = useState([]);
const [districts, setDistricts] = useState([]);
const [searchTerm, setSearchTerm] = useState("");
const [showForm, setShowForm] = useState(false);

const [id, setId] = useState(0);
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [mobile, setMobile] = useState("");
const [countryId, setCountryId] = useState("");
const [stateId, setStateId] = useState("");
const [districtId, setDistrictId] = useState("");
const [genderId, setGenderId] = useState(0);

const genders=[{id: 1, name: "Male" },{ id: 2, name: "Female" },{ id: 3, name: "Other"}];

const baseUrl = process.env.REACT_APP_BASE_URL;`,
    },
    {
      icon: <FaLink className="me-2 text-warning" />,
      title: "Step 2: Load Students, Countries, States, Districts",
      code: `useEffect(() => {
  loadStudents();
  loadCountries();
  loadStates();
  loadDistricts();
}, []);`,
    },
    {
      icon: <FaCheckCircle className="me-2 text-success" />,
      title: "Step 3: Reset Form",
      code: `const resetForm = () => {
  setId(0);
  setName("");
  setEmail("");
  setMobile("");
  setCountryId("");
  setStateId("");
  setDistrictId("");
  setGenderId(0);
  setShowForm(false);
};`,
    },
    {
      icon: <FaCode className="me-2 text-danger" />,
      title: "Step 4: Add or Update Student",
      code: `const handleSubmit = async (e) => {
  e.preventDefault();
  const payload = { id, name, email, mobile, countryId, stateId, districtId, genderId };

  if (id && id > 0) {
    await axios.put(\`\${baseUrl}/students\`, payload);
    Swal.fire("Updated!", "Student record has been updated.", "success");
  } else {
    await axios.post(\`\${baseUrl}/students\`, payload);
    Swal.fire("Added!", "New student has been added.", "success");
  }

  resetForm();
  loadStudents();
};`,
    },
    {
      icon: <FaSearch className="me-2 text-info" />,
      title: "Step 7: Search Students",
      code: `const handleSearch = async (e) => {
  e.preventDefault();
  if (!searchTerm.trim()) {
    loadStudents();
    return;
  }
  const res = await axios.get(\`\${baseUrl}/students/search?query=\${searchTerm}\`);
  setStudents(res.data);
};`,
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
          Searching - React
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

        <div className="card mb-4 shadow-sm">
          <div className="card-header d-flex align-items-center">
            <FaCode className="me-2 text-secondary" />
            <strong>Step 8: Form JSX (Modal Popup)</strong>
          </div>
          <div className="card-body">
            <pre style={preStyle}>
              <code>{`{showForm && (
  <div className="modal d-block">
    <form onSubmit={handleSubmit}>
      <div className="row mb-2">
        <div className="col"><input type="text" value={name} onChange={(e)=>setName(e.target.value)} /></div>
        <div className="col"><input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} /></div>
        <div className="col"><input type="text" value={mobile} onChange={(e)=>setMobile(e.target.value)} /></div>
      </div>
      <div className="row mb-2">
        <div className="col"><select value={countryId} onChange={(e)=>setCountryId(e.target.value)}>{countries.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        <div className="col"><select value={stateId} onChange={(e)=>setStateId(e.target.value)}>{states.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
        <div className="col"><select value={districtId} onChange={(e)=>setDistrictId(e.target.value)}>{districts.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></div>
      </div>
      <div className="mb-3">
        <label className="me-3"><strong>Gender:</strong></label>
        {genders.map(g => (
          <div className="form-check form-check-inline" key={g.id}>
            <input className="form-check-input" type="radio" name="gender" value={g.id} checked={genderId===g.id} onChange={()=>setGenderId(g.id)} />
            <label className="form-check-label">{g.name}</label>
          </div>
        ))}
      </div>
      <div className="d-flex justify-content-center gap-3">
        <button type="submit" className="btn btn-primary">{id?"Update":"Save"}</button>
      </div>
    </form>
  </div>
)}`}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reactsearching;
