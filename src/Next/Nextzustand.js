import "bootstrap/dist/css/bootstrap.min.css";
import { FaCheckCircle, FaLink } from "react-icons/fa";

function Nextzustand() {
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
          Zustand: Login & Logout Documentation
        </h1>

        {renderCard(
          <FaCheckCircle />,
          "Step 1: Create Auth Store",
          `import create from 'zustand';

const useAuthStore = create((set) => ({
  token: null,
  userName: null,
  role: null,
  login: (data) => set({
    token: data.token,
    userName: data.userName,
    role: data.role
  }),
  logout: () => set({
    token: null,
    userName: null,
    role: null
  }),
}));

export default useAuthStore;`
        )}

        {renderCard(
          <FaLink />,
          "Step 2: Login Function",
          `import useAuthStore from './authStore';
import axios from 'axios';

const { login } = useAuthStore();

const handleLoginSubmit = async (email, password) => {
  try {
    const response = await axios.post(\`\${process.env.REACT_APP_BASE_URL}/Auth/login\`, { email, password });
    if(response.data.statusCode === "200") {
      login({
        token: response.data.token,
        userName: response.data.userName,
        role: response.data.role
      });
    } else {
      alert("Login failed");
    }
  } catch (error) {
    console.error("Login error:", error);
  }
};`
        )}

        {renderCard(
          <FaCheckCircle />,
          "Step 3: Logout Function",
          `import useAuthStore from './authStore';

const { logout } = useAuthStore();

const handleLogout = () => {
  logout();  // Clear user info from Zustand store
};`
        )}

        {renderCard(
          <FaLink />,
          "Step 4: Access Auth State",
          `import useAuthStore from './authStore';

function Profile() {
  const { token, userName, role } = useAuthStore();

  return (
    <div>
      {token ? (
        <div>
          <h3>Welcome, {userName}</h3>
          <p>Role: {role}</p>
        </div>
      ) : (
        <p>Please login to continue</p>
      )}
    </div>
  );
}

export default Profile;`
        )}
      </div>
    </div>
  );
}

export default Nextzustand;
