import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaCheckCircle, FaLink } from "react-icons/fa";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";

function Reactredux() {
  const steps = [
    {
      icon: <FaCheckCircle className="me-2 text-success" />,
      title: "Step 1: Handle Login",
      code: `const handleLoginSubmit = async (email, pass) => {
  const res = await axios.post(\`\${process.env.REACT_APP_BASE_URL}/Auth/login\`, { email, pass });
  if(res.data.statusCode === "200") {
    dispatch(loginUser({
      token: res.data.token,
      role: res.data.role,
      userName: res.data.userName
    }));

    setEmail('');
    setPassword('');
    navigate("/dashboard");
  } else {
    alert("Login failed");
  }
};`,
    },
    {
      icon: <FaBook className="me-2 text-primary" />,
      title: "Step 2: Access User Info",
      code: `const userName = auth.userName; // Get user name from Redux
const role = auth.role;           // Get user role
const token = auth.token;         // Get JWT token`,
    },
    {
      icon: <FaLink className="me-2 text-warning" />,
      title: "Step 3: Handle Logout",
      code: `const handleLogout = () => {
  dispatch(logoutUser());
  navigate("/");
};`,
    },
  ];

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h1 className="text-primary fw-bold text-center mb-5">
          Redux: Login & Logout
        </h1>

        {steps.map((step, idx) => (
          <div key={idx} className="card mb-4 shadow-sm">
            <div className="card-header d-flex align-items-center">
              {step.icon}
              <strong>{step.title}</strong>
            </div>
            <div className="card-body">
              <pre className="bg-light p-3 rounded overflow-auto">
                <code>{step.code}</code>
              </pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reactredux;
