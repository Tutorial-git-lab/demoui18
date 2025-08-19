import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaCheckCircle, FaLink } from "react-icons/fa";

function Reactreducer() {
  const steps = [
    {
      icon: <FaBook className="me-2 text-primary" />,
      title: "Step 1: Initial State",
      code: `const initialState = {
  token: null,
  userName: null,
  role: null,
  userImageUrl: null
};`,
    },
    {
      icon: <FaCheckCircle className="me-2 text-success" />,
      title: "Step 2: Reducer Function",
      code: `import { LOGIN_USER, LOGOUT_USER } from './actionTypes';

export const authReducer = (state = initialState, action) => {
  switch(action.type) {
    case LOGIN_USER:
      return {
        ...state,
        token: action.payload.token,
        userName: action.payload.userName,
        role: action.payload.role,
        userImageUrl: action.payload.userImageUrl
      };
    case LOGOUT_USER:
      return {
        ...state,
        token: null,
        userName: null,
        role: null,
        userImageUrl: null
      };
    default:
      return state;
  }
};`,
    },
    {
      icon: <FaLink className="me-2 text-warning" />,
      title: "Step 3: Action Creators",
      code: `export const loginUser = (payload) => ({
  type: LOGIN_USER,
  payload
});

export const logoutUser = () => ({
  type: LOGOUT_USER
});`,
    },
    {
      icon: <FaBook className="me-2 text-primary" />,
      title: "Step 4: Usage in Component",
      code: `import { useDispatch, useSelector } from 'react-redux';
import { loginUser, logoutUser } from './authReducer';

const dispatch = useDispatch();
const auth = useSelector(state => state.auth);

// Login
dispatch(loginUser({ token, userName, role, userImageUrl }));

// Logout
dispatch(logoutUser());`,
    },
  ];

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h1 className="text-primary fw-bold text-center mb-5">
          Redux: Reducer Documentation
        </h1>

        {steps.map((step, idx) => (
          <div key={idx} className="card mb-4 shadow-sm">
            <div className="card-header d-flex align-items-center">
              {step.icon}
              <strong>{step.title}</strong>
            </div>
            <div className="card-body">
              {step.code && (
                <pre className="bg-light p-3 rounded overflow-auto">
                  <code>{step.code}</code>
                </pre>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Optional: shared preStyle for custom tweaks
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

export default Reactreducer;
