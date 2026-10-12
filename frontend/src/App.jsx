import RegisterC from "./components/RegisterC";
import LoginC from "./components/LoginC";
import RegisterR from "./components/RegisterR";
import LoginR from "./components/LoginR";
import Home from "./components/Home";
import RecruiterDashboard from "./components/RecruiterDashboard";
import PostJob from "./components/PostJob";
import LandingPage from "./components/LandingPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import JobDetails from "./components/JobDetails";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/register-candidate" element={<RegisterC />} />
        <Route path="/login-candidate" element={<LoginC />} />
        <Route path="/register-recruiter" element={<RegisterR />} />
        <Route path="/login-recruiter" element={<LoginR />} />
        <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
