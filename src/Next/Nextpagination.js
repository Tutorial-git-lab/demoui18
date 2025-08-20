import {
  FaBook,
  FaLink,
  FaCode,
  FaSearch,
  FaCheckCircle,
} from "react-icons/fa";

function Nextpagination() {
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
    <div
      style={{
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <div className="container bg-white p-5 shadow rounded">
        <h1 className="text-center text-primary fw-bold mb-5">
          <FaSearch className="me-2" />
          React Pagination & CRUD Documentation
        </h1>

        {/* Sections */}
        {[
          {
            icon: <FaBook />,
            title: "Step 1: State Management",
            code: "const [students, setStudents] = useState([]); /* ... */",
          },
          {
            icon: <FaLink />,
            title: "Step 2: Load Data",
            code: "const loadStudents = async () => { /* ... */ }",
          },
          {
            icon: <FaCheckCircle />,
            title: "Step 3: Reset Form",
            code: "const resetForm = () => { /* ... */ }",
          },
          {
            icon: <FaCode />,
            title: "Step 4: Add / Update Student",
            code: "const handleSubmit = async (e) => { /* ... */ }",
          },
          {
            icon: <FaCode />,
            title: "Step 8: Form JSX (Modal Popup)",
            code: "{showForm && (<div className='modal d-block'>/* ... */</div>)}",
          },
          {
            icon: <FaCode />,
            title: "Step 9: Students Table JSX",
            code: "<table className='table table-bordered table-striped'>/* ... */</table>",
          },
          {
            icon: <FaBook />,
            title: "Step 10: Pagination Controls",
            code: "{totalPages > 1 && (<div className='d-flex justify-content-center'>/* ... */</div>)}",
          },
        ].map((section, index) => (
          <section className="mb-5" key={index}>
            <div style={sectionHeaderStyle}>
              {section.icon} {section.title}
            </div>
            <pre style={preStyle}>{section.code}</pre>
          </section>
        ))}

        <div className="alert alert-info text-center mt-4">
          <strong>Tip:</strong> Use Bootstrap modal for forms and responsive
          tables to improve UX.
        </div>
      </div>
    </div>
  );
}

export default Nextpagination;
