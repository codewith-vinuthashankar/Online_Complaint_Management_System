import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>PG Complaint Management</h2>
        <button onClick={() => navigate("/complaint")}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;