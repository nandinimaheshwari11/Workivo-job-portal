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
import MyJobs from "./components/MyJobs";
import EditJob from "./components/EditJob";
import RecruiterApplications from "./components/RecruiterApplications";
import CandidateDashboard from "./components/CandidateDashboard";
import CandidateApplication from "./components/CandidateApplication";
import CompanyProfile from "./components/CompanyProfile";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import { Toaster } from "react-hot-toast";
import CandidateProfile from "./components/CandidateProfile";
import ViewCandidateProfile from "./components/ViewCandidateProfile";
import ViewCompanyProfile from "./components/ViewCompanyProfile";
function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-center"
        containerStyle={{
          position: "fixed",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 99999,
        }}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/LandingPage" element={<LandingPage />} />
        <Route path="/register-candidate" element={<RegisterC />} />
        <Route path="/login-candidate" element={<LoginC />} />
        <Route path="/register-recruiter" element={<RegisterR />} />
        <Route path="/login-recruiter" element={<LoginR />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
        <Route
          path="/recruiter/applications"
          element={<RecruiterApplications />}
        />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/my-jobs" element={<MyJobs />} />
        <Route path="/edit-job/:id" element={<EditJob />} />
        <Route path="/candidate-dashboard" element={<CandidateDashboard />} />
        <Route path="/myapplications" element={<CandidateApplication />} />
        <Route path="/candidate-profile" element={<CandidateProfile />} />
        <Route path="/company-profile" element={<CompanyProfile />} />
        <Route
          path="/candidate-profile/:candidateId"
          element={<ViewCandidateProfile />}
        />
        <Route
          path="/company-profile/:recruiterId"
          element={<ViewCompanyProfile />}
        />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
