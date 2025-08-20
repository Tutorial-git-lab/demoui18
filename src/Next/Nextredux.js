import "bootstrap/dist/css/bootstrap.min.css";
import { FaCheckCircle, FaLink, FaBook } from "react-icons/fa";

function Nextredux() {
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

  const renderCard = (icon, title, content) => (
    <div className="card mb-4 shadow-sm">
      <div className="card-header bg-primary text-white d-flex align-items-center">
        {icon} <span className="ms-2">{title}</span>
      </div>
      <div className="card-body">
        <pre style={preStyle}>{content}</pre>
      </div>
    </div>
  );

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h1 className="text-center text-primary fw-bold mb-5">
          Redux: Login & Logout Documentation
        </h1>

        {renderCard(
          <FaCheckCircle />,
          "Step 1: Handle Login",
          `const handleLoginSubmit = async (email, password) => {
  try {
    const response = await axios.post(\`\${process.env.REACT_APP_BASE_URL}/Auth/login\`, { email, password });
    
    if(response.data.statusCode === "200") {
      // Dispatch login action to Redux store
      dispatch(loginUser({
        token: response.data.token,
        role: response.data.role,
        userName: response.data.userName,
        userImageUrl: response.data.userImageUrl || "https://i.pravatar.cc/40"
      }));

      // Clear form or redirect
      setEmail('');
      setPassword('');
      navigate("/dashboard");
    } else {
      alert("Login failed");
    }
  } catch (error) {
    console.error("Login error:", error);
  }
};`
        )}

        {renderCard(
          <FaBook />,
          "Step 2: Check Login Status",
          `// Check if user is logged in
const isLoggedIn = !!auth.token; // true if token exists in Redux store, false otherwise`
        )}

        {renderCard(
          <FaBook />,
          "Step 3: Access User Info",
          `const userName = auth.userName;       // Get user name from Redux
const role = auth.role;                 // Get user role
const token = auth.token;               // Get JWT token
const userImageUrl = auth.userImageUrl; // Get profile image URL`
        )}

        {renderCard(
          <FaLink />,
          "Step 4: Handle Logout",
          `const handleLogout = () => {
  // Dispatch logout action to Redux store
  dispatch(logoutUser());
  navigate("/"); // Redirect to login or home page
};`
        )}
      </div>
    </div>
  );
}

export default Nextredux;
