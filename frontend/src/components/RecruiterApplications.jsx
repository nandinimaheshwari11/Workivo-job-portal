import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, BriefcaseBusiness, UserRound } from "lucide-react";
import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";
import { apiFetch } from "../api";

function RecruiterApplications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const getApplications = async () => {
      try {
        const response = await apiFetch("/applications/recruiter");
        const data = await response.json();

        if (response.ok && data.success) {
          setApplications(data.applications || []);
        } else {
          setError(data.message || "Unable to fetch applications");
        }
      } catch (error) {
        setError("Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };

    getApplications();
  }, []);
  const handleApplicationStatus = async (applicationId, status) => {
    try {
      const response = await apiFetch(`/applications/${applicationId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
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
        setError(data.message || "Status update failed");
      }
    } catch (error) {
      setError("Unable to update application status");
    }
  };
  return (
    <div className="min-h-screen bg-blue-50">
      <RecruiterHeader setMenuOpen={setMenuOpen} />
      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="p-4 sm:ml-60 sm:p-6">
        <button
          onClick={() => navigate("/recruiter-dashboard")}
          className="mb-4 flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <h1 className="text-3xl font-bold text-slate-900">Job Applications</h1>
        <p className="mt-2 mb-6 text-sm text-slate-500">
          View applications submitted for your job postings.
        </p>

        {loading ? (
          <div className="rounded-xl bg-white p-8 text-center text-slate-500">
            Loading applications...
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-white p-6 text-red-600">
            {error}
          </div>
        ) : applications.length === 0 ? (
          <div className="rounded-xl border border-blue-100 bg-white p-8 text-center">
            <BriefcaseBusiness size={42} className="mx-auto text-blue-400" />
            <h2 className="mt-4 text-lg font-bold text-slate-800">
              No applications yet
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Candidate applications will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {applications.map((application) => (
              <div
                key={application._id}
                className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <UserRound size={24} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="break-words text-lg font-bold text-slate-800">
                      {application.applicant?.username || "Candidate"}
                    </h2>
                    <p className="mt-1 break-all text-sm text-slate-500">
                      {application.applicant?.email || "Email not available"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-lg bg-blue-50 p-3">
                  <p className="text-xs font-medium text-blue-600">
                    Applied for
                  </p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {application.job?.title || "Job"}
                  </p>
                  <p className="text-sm text-slate-500">
                    {application.job?.company || ""}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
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
                <button
                  onClick={() =>
                    navigate(`/candidate-profile/${application.applicant?._id}`)
                  }
                  className="mt-2 w-full rounded-lg border border-blue-600 bg-white px-3 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50"
                >
                  View Candidate Profile
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default RecruiterApplications;
