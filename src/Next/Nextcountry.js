import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaLink, FaCode, FaCheckCircle } from "react-icons/fa";

export default function Nextcountry() {
  return (
    <div
      style={{
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <div className="container bg-white p-4 shadow rounded-3">
        {/* Page Header */}
        <h1 className="fw-bold mb-4 text-center text-primary">
          <FaBook className="me-2" />
          CRUD Operation - Next.js
        </h1>
        <p className="text-center text-muted mb-5">
          A step-by-step guide to implement CRUD using Next.js, Axios, and
          Bootstrap.
        </p>

        {/* Steps wrapped inside Bootstrap cards */}
        <div className="row gy-4">
          {/* Step 1 */}
          <div className="col-md-6">
            <div className="card border-primary shadow-sm h-100">
              <div className="card-header bg-primary text-white fw-bold">
                <FaBook className="me-2" />
                Step 1: State and Base URL
              </div>
              <div className="card-body">
                <pre
                  style={preStyle}
                >{`const [countries, setCountries] = useState([]);
const [id, setId] = useState(0);
const [name, setName] = useState("");
const baseUrl = \`\${process.env.NEXT_PUBLIC_BASE_URL}/Countries\`;`}</pre>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="col-md-6">
            <div className="card border-info shadow-sm h-100">
              <div className="card-header bg-info text-white fw-bold">
                <FaLink className="me-2" />
                Step 2: Load Countries from API
              </div>
              <div className="card-body">
                <pre style={preStyle}>{`useEffect(() => {
  loadCountries();
}, []);

const loadCountries = () => {
  axios.get(baseUrl).then((res) => setCountries(res.data));
};`}</pre>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="col-md-6">
            <div className="card border-success shadow-sm h-100">
              <div className="card-header bg-success text-white fw-bold">
                <FaCheckCircle className="me-2" />
                Step 3: Toast Notifications
              </div>
              <div className="card-body">
                <pre style={preStyle}>{`const toast = (icon, title) => {
  Swal.fire({
    toast: true,
    position: "top-end",
    icon,
    title,
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true
  });
};`}</pre>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="col-md-6">
            <div className="card border-warning shadow-sm h-100">
              <div className="card-header bg-warning text-dark fw-bold">
                <FaCode className="me-2" />
                Step 4: Add or Update Country
              </div>
              <div className="card-body">
                <pre style={preStyle}>{`const handleSave = () => {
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
};`}</pre>
              </div>
            </div>
          </div>

          {/* You can continue similar Bootstrap card pattern for Steps 5–8 */}

          {/* Step 9 Summary */}
          <div className="col-12">
            <div className="card border-dark shadow-sm">
              <div className="card-header bg-dark text-white fw-bold">
                <FaBook className="me-2" />
                Step 9: Summary
              </div>
              <div className="card-body">
                <ul className="list-group list-group-flush">
                  <li className="list-group-item">
                    ✅ Full CRUD operations with Axios (GET, POST, PUT, DELETE)
                  </li>
                  <li className="list-group-item">
                    🟡 SweetAlert2 used for toast notifications and delete
                    confirmation
                  </li>
                  <li className="list-group-item">
                    📝 Form handling with controlled components
                  </li>
                  <li className="list-group-item">
                    📋 Dynamic table rendering of countries with Edit & Delete
                    actions
                  </li>
                  <li className="list-group-item">
                    🆔 Only <code>Id</code> and <code>Name</code> fields are
                    used
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-5">
          <p className="text-muted">
            🚀 Built with <strong>Next.js + Axios + Bootstrap</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

// Shared code block style
const preStyle = {
  backgroundColor: "#f8f9fa",
  fontFamily: "monospace",
  fontSize: "0.9rem",
  border: "1px solid #dee2e6",
  padding: "12px",
  borderRadius: "5px",
  overflowX: "auto",
  whiteSpace: "pre",
};
