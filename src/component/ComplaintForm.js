import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./ComplaintForm.css";

function ComplaintForm() {
  const [formData, setFormData] = useState({
    title: "",
    description: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:8080/api/complaints",
        formData
      );

      navigate("/thankyou");
    } catch (error) {
      console.error(error);
      alert("Error submitting complaint");
    }
  };

  return (
    <div className="form-container">
      <div className="form-box">
        <h2>Submit Your Complaint</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Enter Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="description"
            placeholder="Enter Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default ComplaintForm;