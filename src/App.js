import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./component/Login";
import Complaint from "./component/Complaint";
import ComplaintForm from "./component/ComplaintForm";
import ThankYou from "./component/ThankYou";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/complaint" element={<Complaint />} />
        <Route path="/complaint-form" element={<ComplaintForm />} />
        <Route path="/thankyou" element={<ThankYou />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;