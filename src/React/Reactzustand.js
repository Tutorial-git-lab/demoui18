import "bootstrap/dist/css/bootstrap.min.css";
import { FaCheckCircle, FaLink } from "react-icons/fa";

function Reactzustand() {
  const steps = [
    {
      icon: <FaCheckCircle className="me-2 text-success" />,
      title: "Step 1: Create Auth Store",
      code: `import create from 'zustand';

const useAuthStore = create((set) => ({
  token: null,
  userName: null,
  role: null,
  login: (data) => set({ token: data.token, userName: data.userName, role: data.role }),
  logout: () => set({ token: null, userName: null, role: null })
}));

export default useAuthStore;`,
    },
    {
      icon: <FaLink className="me-2 text-primary" />,
      title: "Step 2: Login Function",
      code: `import useAuthStore from './authStore';
import axios from 'axios';

const { login } = useAuthStore();

const handleLoginSubmit = async (email, pass) => {
  const res = await axios.post(\`\${process.env.REACT_APP_BASE_URL}/Auth/login\`, { email, pass });
  login({ token: res.data.token, userName: res.data.userName, role: res.data.role });
};`,
    },
    {
      icon: <FaCheckCircle className="me-2 text-success" />,
      title: "Step 3: Logout Function",
      code: `import useAuthStore from './authStore';

const { logout } = useAuthStore();

const handleLogout = () => {
  logout();
};`,
    },
    {
      icon: <FaLink className="me-2 text-primary" />,
      title: "Step 4: Access Auth State",
      code: `import useAuthStore from './authStore';

function Profile() {
  const { token, userName, role } = useAuthStore();

  return (
    <div>
      {token ? (<h3>Welcome, {userName}</h3><p>Role: {role}</p>) : (<p>Please login</p>)}
    </div>
  );
}

export default Profile;`,
    },
  ];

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
      <div className="container">
        <h1 className="text-primary fw-bold text-center mb-5">
          Zustand: Login & Logout
        </h1>

        {steps.map((step, idx) => (
          <div key={idx} className="card mb-4 shadow-sm">
            <div className="card-header d-flex align-items-center">
              {step.icon}
              <strong>{step.title}</strong>
            </div>
            <div className="card-body">
              <pre style={preStyle}>
                <code>{step.code}</code>
              </pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reactzustand;
