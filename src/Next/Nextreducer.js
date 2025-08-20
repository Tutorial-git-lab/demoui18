import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaCheckCircle, FaLink } from "react-icons/fa";

function Nextreducer() {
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
          Redux: Reducer Documentation
        </h1>

        {renderCard(
          <FaBook />,
          "Step 1: Initial State",
          `const initialState = {
  token: null,
  userName: null,
  role: null,
  userImageUrl: null
};`
        )}

        {renderCard(
          <FaCheckCircle />,
          "Step 2: Reducer Function",
          `import { LOGIN_USER, LOGOUT_USER } from './actionTypes';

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
};`
        )}

        {renderCard(
          <FaLink />,
          "Step 3: Action Creators",
          `export const loginUser = (payload) => ({
  type: LOGIN_USER,
  payload
});

export const logoutUser = () => ({
  type: LOGOUT_USER
});`
        )}

        {renderCard(
          <FaBook />,
          "Step 4: Usage in Component",
          `import { useDispatch, useSelector } from 'react-redux';
import { loginUser, logoutUser } from './authReducer';

const dispatch = useDispatch();
const auth = useSelector(state => state.auth);

// Login
dispatch(loginUser({ token, userName, role, userImageUrl }));

// Logout
dispatch(logoutUser());`
        )}
      </div>
    </div>
  );
}

export default Nextreducer;
