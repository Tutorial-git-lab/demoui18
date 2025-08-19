import {
  FaBook,
  FaLink,
  FaCode,
  FaSearch,
  FaCheckCircle,
} from "react-icons/fa";

function Reactpagination() {
  const sectionHeaderStyle = {
    borderBottom: "2px solid #007bff",
    paddingBottom: "5px",
    marginBottom: "15px",
    fontSize: "1.2rem",
    fontWeight: "bold",
    color: "#007bff",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  };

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
      <div className="container bg-white p-5 shadow rounded-4">
        <h1 className="fw-bold text-primary text-center mb-5">
          Pagination - React
        </h1>

        {/* Step Sections */}
        {[
          {
            icon: FaBook,
            title: "Step 1: State Management",
            code: `const [students, setStudents] = useState([]); ...`,
          },
          {
            icon: FaLink,
            title: "Step 2: Load Students, Countries, States, Districts",
            code: `const loadStudents = async () => { ... }`,
          },
          {
            icon: FaCheckCircle,
            title: "Step 3: Reset Form",
            code: `const resetForm = () => { ... }`,
          },
          {
            icon: FaCode,
            title: "Step 4: Add or Update Student",
            code: `const handleSubmit = async (e) => { ... }`,
          },
          {
            icon: FaBook,
            title: "Step 5: Edit Student",
            code: `const handleEdit = (std) => { ... }`,
          },
          {
            icon: FaLink,
            title: "Step 6: Delete Student",
            code: `const handleDelete = (studentId) => { ... }`,
          },
          {
            icon: FaSearch,
            title: "Step 7: Search Students",
            code: `const handleSearch = async (e) => { ... }`,
          },
          {
            icon: FaCode,
            title: "Step 8: Form JSX (Modal Popup)",
            code: `{showForm && (<div className="modal d-block">...</div>)}`,
          },
          {
            icon: FaCode,
            title: "Step 9: Students Table JSX",
            code: `<table className="table table-bordered table-striped mt-3">...</table>`,
          },
          {
            icon: FaBook,
            title: "Step 10: Pagination Controls",
            code: `{totalPages > 1 && (<div className="d-flex gap-2 justify-content-center">...</div>)}`,
          },
          {
            icon: FaBook,
            title: "Step 11: Summary",
            code: `✅ CRUD operations with Axios\n🔎 Search with pagination\n📝 Form handling with controlled components\n⚡ Modal popup\n🔔 SweetAlert2 notifications\n📄 Pagination controls`,
          },
        ].map((step, idx) => {
          const Icon = step.icon;
          return (
            <section className="mb-5" key={idx}>
              <div style={sectionHeaderStyle}>
                <Icon /> {step.title}
              </div>
              <pre style={preStyle}>{step.code}</pre>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default Reactpagination;
