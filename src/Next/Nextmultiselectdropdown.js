"use client"; // Next.js client component

import { FaBook, FaLink, FaCode, FaCheckCircle } from "react-icons/fa";

function Nextmultiselectdropdown() {
  return (
    <div
      style={{
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <div className="container">
        {/* Title */}
        <h1 className="fw-bold mb-5 text-primary text-center">
          Multi-Select Dropdown in Next.js
        </h1>

        {/* Steps Wrapper */}
        <div className="row g-4">
          {/* Step 1 */}
          <div className="col-12">
            <div className="card shadow-sm border-0 rounded">
              <div className="card-header bg-primary text-white fw-bold">
                <FaBook className="me-2" />
                Step 1: State and Base URL
              </div>
              <div className="card-body">
                <pre
                  style={preStyle}
                >{`const [employees, setEmployees] = useState([]);
const [countries, setCountries] = useState([]);
const [states, setStates] = useState([]);
const [districts, setDistricts] = useState([]);
const [languages, setLanguages] = useState([]);`}</pre>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="col-12">
            <div className="card shadow-sm border-0 rounded">
              <div className="card-header bg-success text-white fw-bold">
                <FaLink className="me-2" />
                Step 2: Load Data from API
              </div>
              <div className="card-body">
                <pre style={preStyle}>{`useEffect(() => {
  loadEmployees();
  axios.get(\`\${process.env.NEXT_PUBLIC_BASE_URL}/Countries\`).then(res => setCountries(res.data));
}, []);`}</pre>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="col-12">
            <div className="card shadow-sm border-0 rounded">
              <div className="card-header bg-warning text-dark fw-bold">
                <FaCheckCircle className="me-2" />
                Step 3: Reset Form
              </div>
              <div className="card-body">
                <pre style={preStyle}>{`const resetForm = () => {
  setId(null);
  setFirstName("");
  setEmail("");
  setSelectedLanguages([]);
};`}</pre>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="col-12">
            <div className="card shadow-sm border-0 rounded">
              <div className="card-header bg-info text-white fw-bold">
                <FaCode className="me-2" />
                Step 4: Add / Update Employee
              </div>
              <div className="card-body">
                <pre style={preStyle}>{`const handleSubmit = async (e) => {
  e.preventDefault();
  // Payload and API call here...
};`}</pre>
              </div>
            </div>
          </div>

          {/* Step 5 */}
          <div className="col-12">
            <div className="card shadow-sm border-0 rounded">
              <div className="card-header bg-danger text-white fw-bold">
                <FaBook className="me-2" />
                Step 5: Edit Employee
              </div>
              <div className="card-body">
                <pre style={preStyle}>{`const handleEdit = (emp) => {
  setId(emp.id);
  setFirstName(emp.firstName);
  setEmail(emp.email);
};`}</pre>
              </div>
            </div>
          </div>

          {/* Step 6 */}
          <div className="col-12">
            <div className="card shadow-sm border-0 rounded">
              <div className="card-header bg-dark text-white fw-bold">
                <FaLink className="me-2" />
                Step 6: Delete Employee
              </div>
              <div className="card-body">
                <pre style={preStyle}>{`const handleDelete = async (id) => {
  await axios.delete(\`\${baseUrl}/\${id}\`);
};`}</pre>
              </div>
            </div>
          </div>

          {/* Step 7 */}
          <div className="col-12">
            <div className="card shadow-sm border-0 rounded">
              <div className="card-header bg-secondary text-white fw-bold">
                <FaCheckCircle className="me-2" />
                Step 7: Custom Checkbox Option
              </div>
              <div className="card-body">
                <pre style={preStyle}>{`const Option = (props) => (
  <components.Option {...props}>
    <input type="checkbox" checked={props.isSelected} readOnly /> {props.label}
  </components.Option>
);`}</pre>
              </div>
            </div>
          </div>

          {/* Step 8 */}
          <div className="col-12">
            <div className="card shadow-sm border-0 rounded">
              <div className="card-header bg-primary text-white fw-bold">
                <FaCode className="me-2" />
                Step 8: Form JSX
              </div>
              <div className="card-body">
                <pre style={preStyle}>{`<form onSubmit={handleSubmit}>
  <input type="text" placeholder="First Name" />
  <Select isMulti options={languages} />
  <button type="submit">Add Employee</button>
</form>`}</pre>
              </div>
            </div>
          </div>

          {/* Step 9 */}
          <div className="col-12">
            <div className="card shadow-sm border-0 rounded">
              <div className="card-header bg-success text-white fw-bold">
                <FaBook className="me-2" />
                Step 9: Summary
              </div>
              <div className="card-body">
                <ul className="list-group list-group-flush">
                  <li className="list-group-item">✅ Full CRUD with Axios</li>
                  <li className="list-group-item">
                    🟡 SweetAlert2 for notifications
                  </li>
                  <li className="list-group-item">
                    📝 Controlled form handling
                  </li>
                  <li className="list-group-item">
                    📋 Multi-select with react-select
                  </li>
                  <li className="list-group-item">
                    ⚡ Dynamic employee rendering
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Shared preStyle
const preStyle = {
  backgroundColor: "#f1f3f5",
  fontFamily: "monospace",
  fontSize: "0.9rem",
  border: "1px solid #dee2e6",
  padding: "15px",
  borderRadius: "6px",
  overflowX: "auto",
  whiteSpace: "pre",
};

export default Nextmultiselectdropdown;
