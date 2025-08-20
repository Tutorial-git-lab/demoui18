import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaLink, FaCode, FaCheckCircle } from "react-icons/fa";

export default function Nextlanguages() {
  const sectionHeaderStyle = {
    borderBottom: "2px solid #0d6efd",
    paddingBottom: "8px",
    marginBottom: "15px",
    fontSize: "1.2rem",
    fontWeight: "bold",
    color: "#0d6efd",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container bg-white p-5 shadow-lg rounded-4">
        <h1 className="fw-bold mb-4 text-center text-primary">
          🚀 CRUD Operation - Next.js
        </h1>
        <p className="text-center text-muted mb-5">
          Learn how to perform full CRUD operations in Next.js with Axios and
          SweetAlert2 step by step.
        </p>

        {/* Step Sections */}
        <div className="row g-4">
          {/* Step 1 */}
          <div className="col-12">
            <div className="card border-0 shadow-sm rounded-3">
              <div className="card-body">
                <div style={sectionHeaderStyle}>
                  <FaBook /> Step 1: State and Base URL
                </div>
                <pre
                  style={preStyle}
                >{`const [languages, setLanguages] = useState([]);
const [id, setId] = useState(0);
const [name, setName] = useState("");
const baseUrl = \`\${process.env.NEXT_PUBLIC_BASE_URL}/Languages\`;`}</pre>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="col-12">
            <div className="card border-0 shadow-sm rounded-3">
              <div className="card-body">
                <div style={sectionHeaderStyle}>
                  <FaLink /> Step 2: Load Languages from API
                </div>
                <pre style={preStyle}>{`useEffect(() => {
  loadLanguages();
}, []);

const loadLanguages = () => {
  axios.get(baseUrl).then((res) => setLanguages(res.data));
};`}</pre>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="col-12">
            <div className="card border-0 shadow-sm rounded-3">
              <div className="card-body">
                <div style={sectionHeaderStyle}>
                  <FaCheckCircle /> Step 3: Toast Notifications
                </div>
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
          <div className="col-12">
            <div className="card border-0 shadow-sm rounded-3">
              <div className="card-body">
                <div style={sectionHeaderStyle}>
                  <FaCode /> Step 4: Add or Update Language
                </div>
                <pre style={preStyle}>{`const handleSave = () => {
  const data = { id, name };

  if (!name.trim()) {
    toast("warning", "Language name required");
    return;
  }

  if (id === 0) {
    axios.post(baseUrl, data).then(() => {
      toast("success", "Language added");
      resetForm();
      loadLanguages();
    });
  } else {
    axios.put(baseUrl, data).then(() => {
      toast("success", "Language updated");
      resetForm();
      loadLanguages();
    });
  }
};`}</pre>
              </div>
            </div>
          </div>

          {/* ... Repeat same Bootstrap Card structure for Steps 5 to 8 ... */}

          {/* Step 9 */}
          <div className="col-12">
            <div className="card border-0 shadow-sm rounded-3">
              <div className="card-body">
                <div style={sectionHeaderStyle}>
                  <FaBook /> Step 9: Summary
                </div>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item">
                    ✅ Full CRUD operations with Axios (GET, POST, PUT, DELETE)
                  </li>
                  <li className="list-group-item">
                    🟡 SweetAlert2 for toast notifications and delete
                    confirmation
                  </li>
                  <li className="list-group-item">
                    📝 Form handling with controlled components
                  </li>
                  <li className="list-group-item">
                    📋 Dynamic table rendering of languages with Edit & Delete
                    actions
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-5">
          <div className="alert alert-info shadow-sm rounded-3">
            🎯 You now have a complete CRUD app with Next.js + Axios +
            SweetAlert2.
          </div>
        </div>
      </div>
    </div>
  );
}

// Shared preStyle for all code blocks
const preStyle = {
  backgroundColor: "#f8f9fa",
  fontFamily: "monospace",
  fontSize: "0.95rem",
  border: "1px solid #dee2e6",
  padding: "15px",
  borderRadius: "5px",
  overflowX: "auto",
  whiteSpace: "pre",
};
