import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaLink, FaCode, FaCheckCircle } from "react-icons/fa";

function Reactradiobutton() {
  const steps = [
    {
      icon: <FaBook className="me-2 text-primary" />,
      title: "Step 1: State and Base URL",
      code: `const [students, setStudents] = useState([]);
const [countries, setCountries] = useState([]);
const [states, setStates] = useState([]);
const [districts, setDistricts] = useState([]);
const [id, setId] = useState(0);
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [mobile, setMobile] = useState("");
const [countryId, setCountryId] = useState("");
const [stateId, setStateId] = useState("");
const [districtId, setDistrictId] = useState("");
const [genderId, setGenderId] = useState(0);
const genders=[{ id: 1, name: "Male" },{ id: 2, name: "Female" },{ id: 3, name:"Other"}];
const baseUrl = process.env.REACT_APP_BASE_URL;`,
    },
    {
      icon: <FaLink className="me-2 text-success" />,
      title: "Step 2: Load Data from APIs",
      code: `useEffect(() => {
  loadStudents();
  loadCountries();
  loadStates();
  loadDistricts();
}, []);`,
    },
    {
      icon: <FaCheckCircle className="me-2 text-warning" />,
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
      title: "Step 4: Add or Update Student",
      code: `const handleSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    id,
    name,
    email,
    mobile,
    countryId: countryId ? Number(countryId) : null,
    stateId: stateId ? Number(stateId) : null,
    districtId: districtId ? Number(districtId) : null,
    genderId: genderId ? Number(genderId) : null
  };

  if (id > 0) {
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
    // Add Step 5-8 similarly...
  ];

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h1 className="text-primary fw-bold text-center mb-5">
          Radio Button - React
        </h1>

        {steps.map((step, idx) => (
          <div key={idx} className="card mb-4 shadow-sm">
            <div className="card-header d-flex align-items-center">
              {step.icon}
              <strong>{step.title}</strong>
            </div>
            <div className="card-body">
              {step.code && (
                <pre className="bg-light p-3 rounded overflow-auto">
                  <code>{step.code}</code>
                </pre>
              )}
            </div>
          </div>
        ))}

        {/* Summary */}
        <div className="card mb-4 shadow-sm">
          <div className="card-header d-flex align-items-center">
            <FaBook className="me-2 text-primary" />{" "}
            <strong>Step 8: Summary</strong>
          </div>
          <div className="card-body">
            <ul className="fs-5">
              <li>
                ✅ Full CRUD operations with Axios (GET, POST, PUT, DELETE)
              </li>
              <li>
                🟡 SweetAlert2 used for notifications and delete confirmation
              </li>
              <li>📝 Form handling with controlled components</li>
              <li>
                📋 Dynamic table rendering of students with Edit & Delete
                actions
              </li>
              <li>⚡ Gender selection via radio buttons</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// Shared preStyle for all code blocks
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

export default Reactradiobutton;
