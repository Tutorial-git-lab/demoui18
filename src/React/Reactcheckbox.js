import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaLink, FaCode, FaCheckCircle } from "react-icons/fa";

function Reactcheckbox() {
  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        {/* Page Header */}
        <div className="text-center mb-5">
          <h1 className="fw-bold text-primary">
            <FaCheckCircle className="me-2" />
            Checkbox List - React
          </h1>
          <p className="text-muted">
            A step-by-step guide with Bootstrap styling & React code examples
          </p>
        </div>

        {/* Steps Section */}
        <StepCard icon={<FaBook />} title="Step 1: State and Base URL">
          <CodeBlock>
            {`const [employees, setEmployees] = useState([]);
const [countries, setCountries] = useState([]);
const [states, setStates] = useState([]);
const [districts, setDistricts] = useState([]);
const [languages, setLanguages] = useState([]);
const [genders]=useState([{id:1,name:"Male"},{id:2,name:"Female"},{id:3,name:"Other"}]);`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaLink />} title="Step 2: Load Data from API">
          <CodeBlock>
            {`useEffect(() => {
  loadEmployees();
  axios.get(coutryUrl).then(res=>setCountries(res.data));
  axios.get(stateUrl).then(res=>setStates(res.data));
  axios.get(districtUrl).then(res=>setDistricts(res.data));
  axios.get(languageUrl).then(res=>setLanguages(res.data));
}, []);`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaCheckCircle />} title="Step 3: Reset Form">
          <CodeBlock>
            {`const resetForm = () => {
  setId(null);
  setName("");
  setEmail("");
  setMobile("");
  setCountryId("");
  setStateId("");
  setDistrictId("");
  setGenderId("");
  setSelectedLanguages([]);
};`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaCode />} title="Step 4: Add or Update Employee">
          <CodeBlock>
            {`const handleSubmit = async (e) => {
  e.preventDefault();
  const payload = { name, email, mobile, countryId, stateId, districtId, genderId, languages: selectedLanguages };

  if (id !== null) {
    await axios.put(baseUrl, { ...payload, id });
    Swal.fire("Updated!", "Employee updated successfully.", "success");
  } else {
    await axios.post(baseUrl, payload);
    Swal.fire("Added!", "Employee added successfully.", "success");
  }
  resetForm();
  loadEmployees();
};`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaBook />} title="Step 5: Edit Employee">
          <CodeBlock>
            {`const handleEdit = (emp) => {
  setId(emp.id);
  setName(emp.name);
  setEmail(emp.email);
  setMobile(emp.mobile);
  setCountryId(emp.countryId);
  setStateId(emp.stateId);
  setDistrictId(emp.districtId);
  setGenderId(emp.genderId || "");
  setSelectedLanguages(emp.languages?.map(l => l.languageId) || []);
};`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaLink />} title="Step 6: Delete Employee">
          <CodeBlock>
            {`const handleDelete = async (empId) => {
  Swal.fire({
    title: "Are you sure?",
    text: "This will permanently delete the employee.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!"
  }).then(async (result) => {
    if (result.isConfirmed) {
      await axios.delete(\`\${baseUrl}/\${empId}\`);
      loadEmployees();
      Swal.fire("Deleted!", "Employee has been deleted.", "success");
    }
  });
};`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaCode />} title="Step 7: JSX Form & Table">
          <CodeBlock>
            {`<form onSubmit={handleSubmit} className="row g-3">
  <div className="col-md-4">
    <input type="text" value={name} onChange={e => setName(e.target.value)} required className="form-control" placeholder="Name" />
  </div>
  <div className="col-md-4">
    <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="form-control" placeholder="Email" />
  </div>
  <div className="col-md-4">
    <input type="text" value={mobile} onChange={e => setMobile(e.target.value)} className="form-control" placeholder="Mobile" />
  </div>
</form>`}
          </CodeBlock>
        </StepCard>

        {/* Summary Section */}
        <StepCard icon={<FaBook />} title="Step 8: Summary">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">✅ Full CRUD with Axios</li>
            <li className="list-group-item">
              🟡 SweetAlert2 for notifications
            </li>
            <li className="list-group-item">
              📝 Form handling with controlled inputs
            </li>
            <li className="list-group-item">
              📋 Dynamic employee table rendering
            </li>
            <li className="list-group-item">
              ⚡ Linked with Country, State, District, Gender, Languages
            </li>
          </ul>
        </StepCard>
      </div>
    </div>
  );
}

/* Step Card Component */
function StepCard({ icon, title, children }) {
  return (
    <div className="card mb-4 border-0 shadow-lg">
      <div className="card-header bg-primary text-white fw-bold d-flex align-items-center">
        <span className="me-2 fs-5">{icon}</span> {title}
      </div>
      <div className="card-body bg-light">{children}</div>
    </div>
  );
}

/* Code Block Component */
function CodeBlock({ children }) {
  return (
    <pre className="bg-dark text-white p-3 rounded overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Reactcheckbox;
