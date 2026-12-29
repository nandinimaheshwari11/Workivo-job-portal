import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Download, Eye, Users, BriefcaseBusiness } from "lucide-react";
import toast from "react-hot-toast";

import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";
import { apiFetch } from "../api";

const BACKEND_URL = "https://workivo-backend-myni.onrender.com";

function RecruiterApplications() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  // Fetch applications
  const fetchApplications = async () => {
    try {
      setLoading(true);

      const response = await apiFetch("/applications/recruiter");
      const data = await response.json();

      if (response.ok) {
        setApplications(Array.isArray(data) ? data : data.applications || []);
      } else {
        toast.error(data.message || "Unable to fetch applications");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // Update application status
  const updateStatus = async (applicationId, status) => {
    try {
      const response = await apiFetch(`/applications/${applicationId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (response.ok) {
        if (status === "Rejected") {
          setApplications((prev) =>
            prev.filter((app) => app._id !== applicationId),
          );

          toast.success("Application rejected successfully!");
        } else {
          setApplications((prev) =>
            prev.map((app) =>
              app._id === applicationId
                ? { ...app, status: "Shortlisted" }
                : app,
            ),
          );

          toast.success("Application accepted successfully!");
        }
      } else {
        toast.error(data.message || "Status update failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Unable to update status");
    }
  };
  // Status badge colors
  const getStatusStyle = (status) => {
    switch (status) {
      case "Shortlisted":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  // Resume download
  const downloadResume = (applicationId) => {
    window.open(
      `${BACKEND_URL}/applications/${applicationId}/resume`,
      "_blank",
    );
  };

  // View candidate profile
  const viewProfile = (candidateId) => {
    if (!candidateId) {
      toast.error("Candidate profile not available");
      return;
    }

    navigate(`/candidate-profile/${candidateId}`);
  };

  // Accept / Reject buttons
  const StatusActions = ({ app, mobile = false }) => (
    <div className={`flex items-center gap-2 ${mobile ? "w-full" : ""}`}>
      <button
        onClick={() => updateStatus(app._id, "Shortlisted")}
        disabled={app.status === "Shortlisted"}
        className={`${
          mobile ? "flex-1" : ""
        } px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
          app.status === "Shortlisted"
            ? "bg-green-600 text-white border-green-600 cursor-not-allowed"
            : "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
        }`}
      >
        ✓ {app.status === "Shortlisted" ? "Accepted" : "Accept"}
      </button>

      <button
        onClick={() => updateStatus(app._id, "Rejected")}
        className={`${
          mobile ? "flex-1" : ""
        } px-3 py-1.5 rounded-lg text-xs font-semibold border transition bg-red-50 text-red-600 border-red-200 hover:bg-red-100`}
      >
        ✕ Reject
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f7fbff]">
      {/* Header */}
      <RecruiterHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {/* Sidebar */}
      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="pt-12 sm:ml-60 px-4 sm:px-6 lg:px-8 pb-10">
        {/* Center Heading */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Application Management
          </h1>
        </div>

        {/* Applications Section */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          {/* Section Heading */}
          <div className="p-4 text-center sm:p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-900">
              All Applications
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Review candidates and accept or reject applications.
            </p>
          </div>

          {loading ? (
            <div className="py-16 text-center text-slate-500">
              Loading applications...
            </div>
          ) : applications.length === 0 ? (
            <div className="py-16 text-center px-4">
              <div className="mx-auto w-14 h-14 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
                <BriefcaseBusiness size={25} />
              </div>

              <h3 className="font-bold text-slate-800">No Applications Yet</h3>

              <p className="text-sm text-slate-500 mt-2">
                Applications will appear here when candidates apply.
              </p>
            </div>
          ) : (
            <>
              {/* DESKTOP TABLE */}
              <div className="hidden sm:block overflow-x-auto px-5 pb-4">
                <table className="w-full border-separate border-spacing-y-3 text-left">
                  <thead>
                    <tr className="text-sm font-semibold text-slate-500">
                      <th className="px-4 py-2">Candidate</th>
                      <th className="px-4 py-2">Position</th>
                      <th className="px-4 py-2">Status</th>
                      <th className="px-4 py-2">Resume</th>
                      <th className="px-4 py-2">Candidate Profile</th>
                    </tr>
                  </thead>

                  <tbody>
                    {applications.map((app) => (
                      <tr
                        key={app._id}
                        className="bg-white outline outline-1 outline-slate-100 hover:bg-blue-50/40 transition"
                      >
                        {/* Candidate */}
                        <td className="px-4 py-4 rounded-l-xl">
                          <p className="font-semibold text-slate-800 text-sm">
                            {app.applicant?.fullName ||
                              app.applicant?.username ||
                              "Candidate"}
                          </p>

                          <p className="text-xs text-slate-500 mt-1">
                            {app.applicant?.email || ""}
                          </p>
                        </td>

                        {/* Job */}
                        <td className="px-4 py-4">
                          <p className="font-semibold  text-violet-600 text-sm">
                            {app.job?.title || "Job"}
                          </p>
                        </td>

                        {/* Accept and Reject */}
                        <td className="px-4 py-4 ">
                          <StatusActions app={app} />
                        </td>

                        {/* Resume */}
                        <td className="px-4 py-4">
                          <button
                            onClick={() => downloadResume(app._id)}
                            className="flex cursor-pointer items-center gap-2 text-blue-600 hover:text-blue-800 text-sm font-semibold"
                          >
                            <Download size={16} />
                            Download
                          </button>
                        </td>

                        {/* Profile */}
                        <td className="px-4 py-4 rounded-r-xl">
                          <button
                            onClick={() => viewProfile(app.applicant?._id)}
                            className="flex items-center cursor-pointer gap-2 text-slate-600 hover:text-blue-700 text-sm font-semibold"
                          >
                            <Eye size={16} />
                            View Profile
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* MOBILE VIEW */}
              <div className="sm:hidden p-3 space-y-3">
                {applications.map((app) => (
                  <div
                    key={app._id}
                    className="border border-slate-100 rounded-xl p-4 bg-white shadow-sm"
                  >
                    {/* Candidate */}
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 text-lg break-words">
                        {app.applicant?.fullName ||
                          app.applicant?.username ||
                          "Candidate"}
                      </h3>

                      <p className="text-xs text-slate-600 mt-1 break-all">
                        {app.applicant?.email || ""}
                      </p>
                    </div>

                    {/* Job Information */}
                    <div className="border-t border-slate-100 my-3 pt-3">
                      <p className="text-m text-slate-800">Applied for</p>

                      <p className="text-sm font-semibold text-blue-400 mt-1">
                        {app.job?.title || "Job"}
                      </p>
                    </div>

                    {/* Current Status */}
                    <div className="mb-3">
                      <span className="text-xs text-slate-500 mr-2">
                        Current Status:
                      </span>

                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${getStatusStyle(app.status)}`}
                      >
                        {app.status || "Applied"}
                      </span>
                    </div>

                    {/* Accept and Reject */}
                    <StatusActions app={app} mobile />

                    {/* Resume and Profile */}
                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() => downloadResume(app._id)}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold hover:bg-blue-100 transition"
                      >
                        <Download size={15} />
                        Resume
                      </button>

                      <button
                        onClick={() => viewProfile(app.applicant?._id)}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition"
                      >
                        <Eye size={15} />
                        Profile
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default RecruiterApplications;
