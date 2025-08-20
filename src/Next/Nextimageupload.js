"use client"; // Next.js client component

import { FaBook, FaLink, FaCode, FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

function Nextimageupload() {
  const sectionHeader = (icon, text, color = "primary") => (
    <h5 className={`fw-bold text-${color} d-flex align-items-center mb-3`}>
      {icon} <span className="ms-2">{text}</span>
    </h5>
  );

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container bg-white p-5 shadow-lg rounded-4">
        <h1 className="fw-bold mb-5 text-center text-primary">
          🚀 Image Upload - Next.js
        </h1>

        {/* Step 1 */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            {sectionHeader(<FaBook />, "Step 1: State and Base URL")}
            <pre className="bg-light border rounded p-3 small">
              {`const [customers, setCustomers] = useState([]);
const [id, setId] = useState(0);
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [mobile, setMobile] = useState("");
const [image, setImage] = useState(null);
const [existingImage, setExistingImage] = useState(null);
const fileInputRef = useRef();

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;`}
            </pre>
          </div>
        </div>

        {/* Step 2 */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            {sectionHeader(<FaLink />, "Step 2: Load Customers", "success")}
            <pre className="bg-light border rounded p-3 small">
              {`useEffect(() => {
  loadCustomers();
}, []);

const loadCustomers = async () => {
  const res = await axios.get(\`\${baseUrl}/customers\`);
  setCustomers(res.data);
};`}
            </pre>
          </div>
        </div>

        {/* Step 3 */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            {sectionHeader(<FaCheckCircle />, "Step 3: Image Handling", "info")}
            <pre className="bg-light border rounded p-3 small">
              {`const handleImageChange = (e) => setImage(e.target.files[0]);`}
            </pre>
          </div>
        </div>

        {/* Step 4 */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            {sectionHeader(<FaCheckCircle />, "Step 4: Reset Form", "warning")}
            <pre className="bg-light border rounded p-3 small">
              {`const resetForm = () => {
  setId(0);
  setName("");
  setEmail("");
  setMobile("");
  setImage(null);
  setExistingImage(null);
  if (fileInputRef.current) fileInputRef.current.value = null;
};`}
            </pre>
          </div>
        </div>

        {/* Step 5 */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            {sectionHeader(
              <FaCode />,
              "Step 5: Add or Update Customer",
              "danger"
            )}
            <pre className="bg-light border rounded p-3 small">
              {`const handleSubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData();
  formData.append("id", id);
  formData.append("name", name);
  formData.append("email", email);
  formData.append("mobile", mobile);

  if (image) formData.append("image", image);

  if (id && id > 0) {
    await axios.put(\`\${baseUrl}/Customers/UpdateCustomer\`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    Swal.fire("Updated!", "Customer updated successfully.", "success");
  } else {
    await axios.post(\`\${baseUrl}/Customers/AddCustomer\`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    Swal.fire("Added!", "Customer added successfully.", "success");
  }

  resetForm();
  loadCustomers();
};`}
            </pre>
          </div>
        </div>

        {/* Step 6 */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            {sectionHeader(<FaBook />, "Step 6: Edit Customer")}
            <pre className="bg-light border rounded p-3 small">
              {`const handleEdit = (cus) => {
  setId(cus.id);
  setName(cus.name);
  setEmail(cus.email);
  setMobile(cus.mobile);
  setImage(null);
  setExistingImage(cus.image);
  if (fileInputRef.current) fileInputRef.current.value = null;
};`}
            </pre>
          </div>
        </div>

        {/* Step 7 */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            {sectionHeader(<FaLink />, "Step 7: Delete Customer", "danger")}
            <pre className="bg-light border rounded p-3 small">
              {`const handleDelete = async (id) => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!"
  });
  if (result.isConfirmed) {
    await axios.delete(\`\${baseUrl}/Customers/\${id}\`);
    Swal.fire("Deleted!", "Customer has been deleted.", "success");
    loadCustomers();
  }
};`}
            </pre>
          </div>
        </div>

        {/* Step 8: Form JSX */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            {sectionHeader(<FaCode />, "Step 8: Form JSX", "secondary")}
            <pre className="bg-light border rounded p-3 small">
              {`<form onSubmit={handleSubmit} className="row g-3" encType="multipart/form-data">
  <div className="col-md-6">
    <input type="text" className="form-control" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
  </div>
  <div className="col-md-6">
    <input type="email" className="form-control" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
  </div>
  <div className="col-md-6">
    <input type="text" className="form-control" placeholder="Mobile" value={mobile} onChange={e => setMobile(e.target.value)} />
  </div>
  <div className="col-md-6">
    <input type="file" ref={fileInputRef} className="form-control" accept="image/*" onChange={handleImageChange} />
  </div>
  <div className="col-12 d-flex gap-2">
    <button type="submit" className="btn btn-primary">
      {id > 0 ? "Update Customer" : "Add Customer"}
    </button>
    {id > 0 && <button type="button" className="btn btn-secondary" onClick={resetForm}>Cancel</button>}
  </div>
</form>`}
            </pre>
          </div>
        </div>

        {/* Step 9: Table JSX */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            {sectionHeader(<FaCode />, "Step 9: Customer Table JSX", "dark")}
            <pre className="bg-light border rounded p-3 small">
              {`<table className="table table-striped table-hover mt-4">
  <thead className="table-primary">
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Image</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody>
    {customers.map(cus => (
      <tr key={cus.id}>
        <td>{cus.name}</td>
        <td>{cus.email}</td>
        <td>
          {cus.image && (
            <img src={\`\${baseUrl}/Uploads/\${cus.image}\`} alt="Customer" width={60} height={60} className="rounded" />
          )}
        </td>
        <td>
          <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(cus)}>Edit</button>
          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(cus.id)}>Delete</button>
        </td>
      </tr>
    ))}
  </tbody>
</table>`}
            </pre>
          </div>
        </div>

        {/* Step 10: Summary */}
        <div className="alert alert-info rounded-3 shadow-sm">
          {sectionHeader(<FaBook />, "Step 10: Summary", "info")}
          <ul className="mb-0">
            <li>✅ CRUD operations with Axios</li>
            <li>🖼️ Image upload using FormData</li>
            <li>📝 Form handling with controlled components</li>
            <li>⚡ Preview existing image while editing</li>
            <li>🔔 SweetAlert2 for notifications & confirmations</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Nextimageupload;
