"use client"; // Next.js client component

import { FaBook, FaLink, FaCode, FaCheckCircle } from "react-icons/fa";

function Nextcheckbox() {
  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container bg-white p-5 shadow rounded">
        <h1 className="fw-bold mb-5 text-primary text-center">
          📋 Next.js Employee CRUD with Checkboxes
        </h1>

        {/* Bootstrap Accordion for steps */}
        <div className="accordion" id="crudAccordion">
          {/* Step 1 */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingOne">
              <button
                className="accordion-button fw-bold text-primary"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseOne"
              >
                <FaBook className="me-2" /> Step 1: State and Base URL
              </button>
            </h2>
            <div
              id="collapseOne"
              className="accordion-collapse collapse show"
              data-bs-parent="#crudAccordion"
            >
              <div className="accordion-body">
                <CodeBlock>{`const [employees, setEmployees] = useState([]);
const [countries, setCountries] = useState([]);
const [states, setStates] = useState([]);
const [districts, setDistricts] = useState([]);
const [languages, setLanguages] = useState([]);
const [genders] = useState([
  { id: 1, name: "Male" },
  { id: 2, name: "Female" },
  { id: 3, name: "Other" }
]);

const [id, setId] = useState(null);
const [firstName, setFirstName] = useState("");
const [middleName, setMiddleName] = useState("");
const [lastName, setLastName] = useState("");
const [address, setAddress] = useState("");
const [email, setEmail] = useState("");
const [mobile, setMobile] = useState("");
const [countryId, setCountryId] = useState("");
const [stateId, setStateId] = useState("");
const [districtId, setDistrictId] = useState("");
const [genderId, setGenderId] = useState("");
const [selectedLanguages, setSelectedLanguages] = useState([]);

const baseUrl = \`\${process.env.NEXT_PUBLIC_BASE_URL}/Employees\`;`}</CodeBlock>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <AccordionItem
            step="2"
            title="Load Data from API"
            icon={<FaLink />}
            code={`useEffect(() => {
  loadEmployees();
  axios.get(\`\${process.env.NEXT_PUBLIC_BASE_URL}/Countries\`).then(res => setCountries(res.data));
  axios.get(\`\${process.env.NEXT_PUBLIC_BASE_URL}/States\`).then(res => setStates(res.data));
  axios.get(\`\${process.env.NEXT_PUBLIC_BASE_URL}/Districts\`).then(res => setDistricts(res.data));
  axios.get(\`\${process.env.NEXT_PUBLIC_BASE_URL}/Languages\`).then(res => setLanguages(res.data));
}, []);

const loadEmployees = () => {
  axios.get(baseUrl).then(res => setEmployees(res.data));
};`}
          />

          {/* Step 3 */}
          <AccordionItem
            step="3"
            title="Reset Form"
            icon={<FaCheckCircle />}
            code={`const resetForm = () => {
  setId(null);
  setFirstName("");
  setMiddleName("");
  setLastName("");
  setAddress("");
  setEmail("");
  setMobile("");
  setCountryId("");
  setStateId("");
  setDistrictId("");
  setGenderId("");
  setSelectedLanguages([]);
};`}
          />

          {/* Step 4 */}
          <AccordionItem
            step="4"
            title="Add or Update Employee"
            icon={<FaCode />}
            code={`const handleSubmit = async (e) => {
  e.preventDefault();
  const payload = { ... };

  try {
    if (id !== null) {
      await axios.put(baseUrl, { ...payload, id });
      Swal.fire("Updated!", "Employee updated successfully.", "success");
    } else {
      await axios.post(baseUrl, payload);
      Swal.fire("Added!", "Employee added successfully.", "success");
    }
    resetForm();
    loadEmployees();
  } catch (error) {
    Swal.fire("Error", "Something went wrong while saving.", "error");
  }
};`}
          />

          {/* Step 7 (JSX Form Example) */}
          <AccordionItem
            step="7"
            title="JSX Form & Table"
            icon={<FaCode />}
            code={`<form onSubmit={handleSubmit} className="row g-3">
  <div className="col-md-4">
    <input className="form-control" placeholder="First Name" required />
  </div>
  <div className="col-md-4">
    <input className="form-control" placeholder="Middle Name" />
  </div>
  <div className="col-md-4">
    <input className="form-control" placeholder="Last Name" required />
  </div>
  <div className="col-md-6">
    <input className="form-control" type="email" placeholder="Email" />
  </div>
  <div className="col-md-6">
    <input className="form-control" placeholder="Mobile" />
  </div>

  <div className="col-md-4">
    <select className="form-select">
      <option>Select Country</option>
    </select>
  </div>
  <div className="col-md-4">
    <select className="form-select">
      <option>Select State</option>
    </select>
  </div>
  <div className="col-md-4">
    <select className="form-select">
      <option>Select District</option>
    </select>
  </div>

  <div className="col-12">
    <label className="form-label">Gender</label><br />
    <div className="form-check form-check-inline">
      <input className="form-check-input" type="radio" name="gender" value="1" />
      <label className="form-check-label">Male</label>
    </div>
    <div className="form-check form-check-inline">
      <input className="form-check-input" type="radio" name="gender" value="2" />
      <label className="form-check-label">Female</label>
    </div>
  </div>

  <div className="col-12">
    <label className="form-label">Languages</label><br />
    <div className="form-check form-check-inline">
      <input className="form-check-input" type="checkbox" value="1" />
      <label className="form-check-label">English</label>
    </div>
    <div className="form-check form-check-inline">
      <input className="form-check-input" type="checkbox" value="2" />
      <label className="form-check-label">Hindi</label>
    </div>
  </div>

  <div className="col-12">
    <button type="submit" className="btn btn-primary">
      Add Employee
    </button>
  </div>
</form>`}
          />

          {/* Step 8 */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingEight">
              <button
                className="accordion-button fw-bold text-primary"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseEight"
              >
                <FaBook className="me-2" /> Step 8: Summary
              </button>
            </h2>
            <div
              id="collapseEight"
              className="accordion-collapse collapse"
              data-bs-parent="#crudAccordion"
            >
              <div className="accordion-body">
                <ul className="list-group">
                  <li className="list-group-item">✅ CRUD with Axios</li>
                  <li className="list-group-item">⚡ SweetAlert2 for alerts</li>
                  <li className="list-group-item">
                    📋 Bootstrap forms & tables
                  </li>
                  <li className="list-group-item">📝 Controlled form inputs</li>
                  <li className="list-group-item">
                    🌍 Employee linked to multiple entities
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

/* Reusable AccordionItem Component */
function AccordionItem({ step, title, icon, code }) {
  const collapseId = `collapse${step}`;
  const headingId = `heading${step}`;

  return (
    <div className="accordion-item">
      <h2 className="accordion-header" id={headingId}>
        <button
          className="accordion-button collapsed fw-bold text-primary"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#${collapseId}`}
        >
          {icon} {`Step ${step}: ${title}`}
        </button>
      </h2>
      <div
        id={collapseId}
        className="accordion-collapse collapse"
        data-bs-parent="#crudAccordion"
      >
        <div className="accordion-body">
          <CodeBlock>{code}</CodeBlock>
        </div>
      </div>
    </div>
  );
}

/* Bootstrap-friendly CodeBlock */
function CodeBlock({ children }) {
  return (
    <pre className="bg-light border rounded p-3 text-dark small overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Nextcheckbox;
