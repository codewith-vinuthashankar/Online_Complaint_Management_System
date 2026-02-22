import { useNavigate } from "react-router-dom";
import "./Complaint.css";

function Complaint() {
  const navigate = useNavigate();

  return (
    <div className="complaint-container">
      <div className="complaint-box">
        <h2>Welcome to Online Complaint Website</h2>
        <button onClick={() => navigate("/complaint-form")}>
          Raise Complaint
        </button>
      </div>
    </div>
  );
}

export default Complaint;