import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaLink, FaCode, FaCheckCircle } from "react-icons/fa";

function Reactcountry() {
  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        {/* Page Header */}
        <div className="text-center mb-5">
          <h1 className="fw-bold text-primary">🌍 CRUD Operation - React</h1>
          <p className="text-muted fs-5">
            Learn step by step how to build a <b>React CRUD App</b> with Axios,
            SweetAlert2 & Bootstrap 🚀
          </p>
        </div>

        {/* Step Cards */}
        <StepCard icon={<FaBook />} title="Step 1: State and Base URL">
          <CodeBlock>
            {`const [countries, setCountries] = useState([]);
const [id, setId] = useState(0);
const [name, setName] = useState("");
const baseUrl = \`\${process.env.REACT_APP_BASE_URL}/Countries\`;`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaLink />} title="Step 2: Load Countries from API">
          <CodeBlock>
            {`useEffect(() => {
  loadCountries();
}, []);

const loadCountries = () => {
  axios.get(baseUrl).then((res) => setCountries(res.data));
};`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaCheckCircle />} title="Step 3: Toast Notifications">
          <CodeBlock>
            {`const toast = (icon, title) => {
  Swal.fire({
    toast: true,
    position: "top-end",
    icon,
    title,
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true
  });
};`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaCode />} title="Step 4: Add or Update Country">
          <CodeBlock>
            {`const handleSave = () => {
  const data = { id, name };

  if (!name.trim()) {
    toast("warning", "Country name required");
    return;
  }

  if (id === 0) {
    axios.post(baseUrl, data).then(() => {
      toast("success", "Country added");
      resetForm();
      loadCountries();
    });
  } else {
    axios.put(baseUrl, data).then(() => {
      toast("success", "Country updated");
      resetForm();
      loadCountries();
    });
  }
};`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaBook />} title="Step 5: Edit Country">
          <CodeBlock>
            {`const handleEdit = (country) => {
  setId(country.id);
  setName(country.name);
};`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaLink />} title="Step 6: Delete Country">
          <CodeBlock>
            {`const handleDelete = (countryId) => {
  Swal.fire({
    title: "Delete country?",
    text: "This cannot be undone!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes"
  }).then((result) => {
    if (result.isConfirmed) {
      axios.delete(\`\${baseUrl}/\${countryId}\`).then(() => {
        toast("success", "Country deleted");
        loadCountries();
      });
    }
  });
};`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaCheckCircle />} title="Step 7: Reset Form">
          <CodeBlock>
            {`const resetForm = () => {
  setId(0);
  setName("");
};`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaCode />} title="Step 8: Component JSX">
          <CodeBlock>
            {`<div className="container mt-4">
  <h2 className="text-success mb-3">Manage Countries</h2>

  <div className="mb-3">
    <input type="text" value={name} 
      onChange={(e) => setName(e.target.value)} 
      className="form-control" 
      placeholder="Enter Country Name"/>
  </div>

  <div className="mb-4">
    <button className="btn btn-primary me-2" onClick={handleSave}>
      Save Country
    </button>
    <button className="btn btn-secondary" onClick={resetForm}>
      Reset
    </button>
  </div>

  <table className="table table-bordered table-hover shadow-sm">
    <thead className="table-primary">
      <tr>
        <th>ID</th>
        <th>Country Name</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {countries.map((c) => (
        <tr key={c.id}>
          <td>{c.id}</td>
          <td>{c.name}</td>
          <td>
            <button className="btn btn-sm btn-warning me-2" 
              onClick={() => handleEdit(c)}>
              Edit
            </button>
            <button className="btn btn-sm btn-danger" 
              onClick={() => handleDelete(c.id)}>
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>`}
          </CodeBlock>
        </StepCard>

        <StepCard icon={<FaBook />} title="Step 9: Summary">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              ✅ CRUD with Axios (GET, POST, PUT, DELETE)
            </li>
            <li className="list-group-item">
              🟡 SweetAlert2 for Toasts & Confirmations
            </li>
            <li className="list-group-item">📝 Controlled Form Inputs</li>
            <li className="list-group-item">
              📋 Dynamic Table with Edit & Delete
            </li>
            <li className="list-group-item">
              🆔 Uses only <code>Id</code> & <code>Name</code>
            </li>
          </ul>
        </StepCard>
      </div>
    </div>
  );
}

// Reusable Step Card
function StepCard({ icon, title, children }) {
  return (
    <div className="card mb-4 shadow rounded-3">
      <div className="card-header bg-white text-primary fw-bold d-flex align-items-center gap-2">
        <span className="fs-4">{icon}</span> {title}
      </div>
      <div className="card-body">{children}</div>
    </div>
  );
}

// Reusable CodeBlock
function CodeBlock({ children }) {
  return (
    <pre className="bg-dark text-white p-3 rounded shadow-sm overflow-auto">
      <code>{children}</code>
    </pre>
  );
}

export default Reactcountry;
