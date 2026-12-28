import { useState, useEffect } from "react";
import CandidateSidebar from "./CandidateSidebar";
import CandidateHeader from "./CandidateHeader";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, BriefcaseBusiness, CalendarDays } from "lucide-react";
import { apiFetch } from "../api";
import toast from "react-hot-toast";

function CandidateApplication() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applications, setApplications] = useState([]);

  const navigate = useNavigate();

  // Fetch candidate applications
  useEffect(() => {
    const getapplication = async () => {
      try {
        const response = await apiFetch("/applications/myapplications", {
          method: "GET",
        });

        const data = await response.json();

        if (response.ok && data.success) {
          setApplications(data.applications || []);
        } else {
          setError(data.message || "Unable to fetch applications");
        }
      } catch (error) {
        console.error(error);
        setError("Unable to connect server");
      } finally {
        setLoading(false);
      }
    };

    getapplication();
  }, []);

  // Withdraw application
  const withdrawApplication = async (id) => {
    try {
      const response = await apiFetch(`/applications/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setApplications((prev) =>
          prev.filter((application) => application._id !== id),
        );

        toast.success("Application withdrawn successfully!");
      } else {
        toast.error(data.message || "Unable to withdraw application!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Server error. Please try again!");
    }
  };

  // Job title
  const getJobTitle = (app) => {
    return app.job?.title || "Job Position";
  };

  // Applied date
  const getAppliedDate = (app) => {
    return app.createdAt
      ? new Date(app.createdAt).toLocaleDateString("en-IN")
      : "Date unavailable";
  };

  // Status colors
  const getStatusStyle = (status) => {
    switch (status) {
      case "Applied":
        return "bg-violet-100 text-violet-800 border-violet-200";

      case "Shortlisted":
        return "bg-purple-100 text-purple-800 border-purple-200";

      case "Rejected":
        return "bg-red-100 text-red-700 border-red-200";

      case "Hired":
        return "bg-green-100 text-green-700 border-green-200";

      case "Withdrawn":
        return "bg-slate-100 text-slate-600 border-slate-200";

      default:
        return "bg-slate-100 text-slate-600 border-slate-200";
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8ff]">
      {/* Header */}
      <CandidateHeader setMenuOpen={setMenuOpen} />

      {/* Sidebar */}
      <CandidateSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="p-4 sm:ml-60 sm:p-6">
        {/* Heading */}
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Job Applications
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View and manage all your job applications.
          </p>
        </div>

        {/* Loading / Error / Empty / Applications */}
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
              Your applied job applications will appear here.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Explore Jobs
            </button>
          </div>
        ) : (
          <>
            {/* Applications Table and Mobile Cards */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 p-4 sm:p-5">
                <h2 className="text-lg font-bold text-[#202052]">
                  All Applications
                </h2>

                <span className="rounded-lg bg-violet-50 px-3 py-1.5 text-sm font-semibold text-violet-700">
                  {applications.length} Jobs
                </span>
              </div>

              <div className="p-3 sm:p-5">
                {/* Desktop Table */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="w-full border-separate border-spacing-y-3 text-left">
                    <thead>
                      <tr className="text-sm font-semibold text-slate-500">
                        <th className="px-5 py-3">Company</th>
                        <th className="px-5 py-3">Job Position</th>
                        <th className="px-5 py-3">Date Applied</th>
                        <th className="px-5 py-3">Status</th>
                        <th className="px-5 py-3 text-right">Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {applications.map((app) => (
                        <tr
                          key={app._id}
                          onClick={() => navigate(`/jobs/${app.job?._id}`)}
                          className="bg-white outline outline-1 outline-slate-100 hover:bg-violet-50/50 transition cursor-pointer"
                        >
                          <td className="rounded-l-xl px-5 py-4 text-lg font-bold text-[#2563EB]">
                            {app.job?.company || "Company"}
                          </td>

                          <td className="px-5 py-5">
                            <span className="text-sm font-semibold text-[#15803D]">
                              {getJobTitle(app)}
                            </span>
                          </td>

                          <td className="px-5 py-5">
                            <span className="text-sm text-slate-800">
                              {getAppliedDate(app)}
                            </span>
                          </td>

                          <td className="px-5 py-5">
                            <span
                              className={`inline-flex rounded-lg border px-3 py-2 text-sm font-medium ${getStatusStyle(app.status)}`}
                            >
                              {app.status}
                            </span>
                          </td>

                          <td className="rounded-r-xl px-5 py-5 text-right">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                withdrawApplication(app._id);
                              }}
                              disabled={[
                                "Rejected",
                                "Hired",
                                "Withdrawn",
                              ].includes(app.status)}
                              className="rounded-lg cursor-pointer border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              Withdraw
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Layout */}
                <div className="sm:hidden flex flex-col gap-3">
                  {applications.map((app) => (
                    <div
                      key={app._id}
                      onClick={() => navigate(`/jobs/${app.job?._id}`)}
                      className="w-full rounded-xl border border-violet-100 bg-white p-4 shadow-sm cursor-pointer hover:bg-violet-50/50 transition"
                    >
                      <div className="flex flex-col gap-3">
                        {/* Job Title and Company */}
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="text-sm font-bold text-[#15803D]">
                            {getJobTitle(app)}
                          </h3>

                          <p className="text-sm font-bold text-[#2563EB] text-right">
                            {app.job?.company || "Company"}
                          </p>
                        </div>

                        {/* Date */}
                        <div>
                          <p className="text-sm text-slate-800">Date Applied</p>
                          <p className="mt-1 text-sm font-medium text-slate-700">
                            {getAppliedDate(app)}
                          </p>
                        </div>

                        {/* Status and Withdraw */}
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`inline-flex rounded-lg border px-3 py-2 text-sm font-medium ${getStatusStyle(app.status)}`}
                          >
                            {app.status}
                          </span>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              withdrawApplication(app._id);
                            }}
                            disabled={[
                              "Rejected",
                              "Hired",
                              "Withdrawn",
                            ].includes(app.status)}
                            className="rounded-lg cursor-pointer border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100 disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            Withdraw
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default CandidateApplication;
