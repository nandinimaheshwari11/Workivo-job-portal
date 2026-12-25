import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";
import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  BriefcaseBusiness,
  FileText,
  CalendarCheck,
  UserCheck,
  MapPin,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api";
function RecruiterDashboard() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const [applications, setApplications] = useState([]);
  useEffect(() => {
    const getJobs = async () => {
      try {
        const response = await apiFetch("/jobs/myjobs");

        const data = await response.json();

        if (response.ok && data.success) {
          setJobs(data.jobs);
        }
      } catch (error) {
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };

    getJobs();
  }, []);
  useEffect(() => {
    const getApplications = async (params) => {
      try {
        const response = await apiFetch("/applications/recruiter");
        const data = await response.json();
        if (response.ok && data.success) {
          setApplications(data.applications || []);
        }
      } catch (error) {
        console.log(error.message);
      }
    };
    getApplications();
  }, []);
  const handleApplicationStatus = async (applicationId, status) => {
    try {
      const response = await apiFetch(`/applications/${applicationId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setApplications((prev) =>
          prev.map((application) =>
            application._id === applicationId
              ? { ...application, status }
              : application,
          ),
        );
      } else {
        console.log(data.message || "Status update failed");
      }
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <div className="min-h-screen ">
      {/* Header */}
      <RecruiterHeader setMenuOpen={setMenuOpen} />

      {/* Sidebar */}
      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {/* Main Content */}
      <main className="sm:ml-60 p-4 sm:p-6">
        {/* Heading */}
        <div className="mb-6 text-center">
          <h1 className="text-4xl sm:text-4xl font-bold text-slate-900">
            Dashboard
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Manage your jobs and applications.
          </p>
        </div>
        {/* States */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {/* Total Jobs */}
          <div className="bg-blue-50 rounded-xl border p-4">
            <div className="flex items-center gap-2">
              <BriefcaseBusiness size={21} className="text-blue-600" />

              <p className="text-sm text-slate-500">Total Jobs</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-2">
              {jobs.length}
            </h2>
          </div>

          {/* Total Applications */}
          <div className="bg-purple-50 rounded-xl border p-4">
            <div className="flex items-center gap-2">
              <FileText size={21} className="text-blue-600" />

              <p className="text-sm text-slate-500">Total Applications</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-2">
              {" "}
              {applications.length}
            </h2>
          </div>

          {/* Interviews Scheduled */}
          <div className="bg-orange-50 rounded-xl border p-4">
            <div className="flex items-center gap-2">
              <CalendarCheck size={21} className="text-blue-600" />

              <p className="text-sm text-slate-500">Shortlisted Candidates</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-2">
              {
                applications.filter((app) => app.status === "Shortlisted")
                  .length
              }
            </h2>
          </div>

          {/* Hired Candidates */}
          <div className="bg-green-50 rounded-xl border p-4">
            <div className="flex items-center gap-2">
              <UserCheck size={21} className="text-blue-600" />

              <p className="text-sm text-slate-500">Hired Candidates</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-2">
              {applications.filter((app) => app.status === "Hired").length}
            </h2>
          </div>
        </div>

        {/* Recent Applications */}
        <div className="mt-6 rounded-xl border border-blue-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Recent Applications
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Latest candidate applications
              </p>
            </div>

            <button
              onClick={() => navigate("/recruiter/applications")}
              className="shrink-0 text-sm font-semibold text-blue-600 hover:underline"
            >
              View All
            </button>
          </div>

          {applications.length === 0 ? (
            <p className="mt-4 rounded-lg bg-white p-4 text-sm text-slate-500">
              No applications yet.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
              {applications.slice(0, 3).map((application) => (
                <div
                  key={application._id}
                  className="rounded-lg border border-blue-100 bg-white p-4"
                >
                  <p className="font-semibold text-slate-800">
                    {application.applicant?.username || "Candidate"}
                  </p>

                  <p className="mt-1 break-all text-sm text-slate-500">
                    {application.applicant?.email || "Email not available"}
                  </p>

                  <div className="mt-3 border-t border-blue-400 pt-3">
                    <p className="text-xs font-medium text-blue-600">
                      Applied for
                    </p>
                    <p className="mt-1 font-medium text-slate-800">
                      {application.job?.title || "Job"}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-700">
                      {application.status || "Applied"}
                    </span>
                    <span className="text-xs text-slate-400">
                      {application.createdAt
                        ? new Date(application.createdAt).toLocaleDateString(
                            "en-IN",
                          )
                        : ""}
                    </span>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() =>
                        handleApplicationStatus(application._id, "Shortlisted")
                      }
                      disabled={application.status === "Shortlisted"}
                      className="flex-1 rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Shortlisted
                    </button>

                    <button
                      onClick={() =>
                        handleApplicationStatus(application._id, "Rejected")
                      }
                      disabled={application.status === "Rejected"}
                      className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() =>
                        handleApplicationStatus(application._id, "Hired")
                      }
                      disabled={
                        application.status === "Hired" ||
                        application.status === "Rejected"
                      }
                      className="flex-1 rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                    >
                      Hired
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      window.open(
                        `https://workivo-backend-myni.onrender.com/applications/${application._id}/resume`,
                        "_blank",
                      );
                    }}
                    className="mt-3 w-full rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    View Resume
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default RecruiterDashboard;
