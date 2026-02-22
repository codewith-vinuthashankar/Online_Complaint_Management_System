import { useNavigate } from "react-router-dom";
import "./ThankYou.css";

function ThankYou() {
  const navigate = useNavigate();

  return (
    <div className="thankyou-container">
      <div className="thankyou-box">
        <h2>Thank You for Submitting</h2>
        <button onClick={() => navigate("/")}>
          Go to Login
        </button>
      </div>
    </div>
  );
}

export default ThankYou;