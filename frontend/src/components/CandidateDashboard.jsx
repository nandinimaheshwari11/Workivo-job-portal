import CandidateSidebar from "./CandidateSidebar";
import CandidateHeader from "./CandidateHeader";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import {
  Send,
  Clock,
  Star,
  ChartNoAxesCombined,
  Briefcase,
  Heading2,
} from "lucide-react";

function CandidateDashboard() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
  const withdrawApplication = async (id) => {
    try {
      const response = await apiFetch(`/applications/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setApplications((prev) =>
          prev.map((app) =>
            app._id === id ? { ...app, status: "Withdrawn" } : app,
          ),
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
  // Dashboard calculations
  const totalApplications = applications.length;

  const awaitingResponse = applications.filter(
    (app) => app.status === "Applied",
  ).length;

  const shortlisted = applications.filter(
    (app) => app.status === "Shortlisted",
  ).length;

  const responded = applications.filter((app) =>
    ["Shortlisted", "Rejected", "Hired"].includes(app.status),
  ).length;

  const responseRate =
    totalApplications === 0
      ? 0
      : Math.round((responded / totalApplications) * 100);

  // Dashboard cards
  const dashboardCards = [
    {
      title: "Total Applications",
      value: totalApplications,
      description: "Jobs applied for",
      icon: Send,
      color: "text-violet-700",
      bg: "bg-violet-100",
    },
    {
      title: "Awaiting Response",
      value: awaitingResponse,
      description: "Waiting for employer",
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
    {
      title: "Shortlisted",
      value: shortlisted,
      description: "Companies interested",
      icon: Star,
      color: "text-purple-700",
      bg: "bg-purple-100",
    },
    {
      title: "Response Rate",
      value: `${responseRate}%`,
      description: "Employer responses",
      icon: ChartNoAxesCombined,
      color: "text-green-600",
      bg: "bg-green-100",
    },
  ];

  // Status colours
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

  // Job title helper
  const getJobTitle = (app) => {
    const job = app.job || app.jobId || app.jobDetails || {};

    return job.title || job.jobTitle || app.jobTitle || "Job Position";
  };

  // Date helper
  const getAppliedDate = (app) => {
    return app.createdAt
      ? new Date(app.createdAt).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "Date unavailable";
  };

  return (
    <div className="min-h-screen bg-[#F5F4FA]">
      {/* Header */}
      <CandidateHeader setMenuOpen={setMenuOpen} />

      {/* Sidebar */}
      <CandidateSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {/* Main Content */}
      <main className="sm:ml-60 p-4 sm:p-6 lg:p-8">
        {/* Dashboard Heading */}
        <div className="mb-7">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#202052]">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Track your job search and applications.
          </p>
        </div>

        {loading ? (
          <p className="text-center text-slate-500 py-10">
            Loading dashboard...
          </p>
        ) : error ? (
          <p className="text-center text-red-600 py-10">{error}</p>
        ) : (
          <>
            {/* Dashboard Statistics Cards */}
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5">
              {dashboardCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-violet-100 bg-white p-3 sm:p-5 shadow-md shadow-violet-100/60  hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-slate-500">
                          {card.title}
                        </p>

                        <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#202052]">
                          {card.value}
                        </h2>
                      </div>

                      <div
                        className={`${card.bg} rounded-xl p-2 sm:p-3 shrink-0`}
                      >
                        <Icon
                          className={`h-5 w-5 sm:h-7 sm:w-7 ${card.color}`}
                        />
                      </div>
                    </div>

                    <p className="mt-2 text-[10px] sm:text-xs text-slate-500">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Recent Applications */}
            <div className="mt-8 rounded-2xl border border-violet-100 bg-white shadow-lg shadow-violet-100/50 overflow-hidden">
              {/* Section Heading */}
              <div className="flex items-center justify-between gap-3 border-b border-violet-100 bg-gradient-to-r from-violet-50 to-white px-4 sm:px-6 py-5">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#202052]">
                    Recent Applications
                  </h2>

                  <p className="mt-1 text-xs sm:text-sm text-slate-500">
                    Track the status of your job applications.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/myapplications")}
                  className="rounded-lg cursor-pointer bg-violet-100 px-3 py-2 text-xs sm:text-sm font-semibold text-violet-700 hover:bg-violet-200 transition"
                >
                  View All
                </button>
              </div>

              {/* Empty State */}
              {applications.length === 0 ? (
                <div className="py-12 text-center">
                  <Briefcase className="mx-auto h-10 w-10 text-violet-300" />

                  <p className="mt-3 font-semibold text-slate-700">
                    No applications yet
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Start applying for jobs to see them here.
                  </p>

                  <button
                    onClick={() => navigate("/")}
                    className="mt-5 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 transition"
                  >
                    Explore Jobs
                  </button>
                </div>
              ) : (
                <div className="p-3 sm:p-5">
                  {/* Desktop Table */}

                  {/* Desktop Table */}
                  <div className="hidden sm:block overflow-x-auto">
                    <table className="w-full border-separate border-spacing-y-3 text-left">
                      <thead>
                        <tr className="text-sm font-semibold text-slate-500">
                          <th className="px-5 py-3 text-left">Company</th>
                          <th className="px-5 py-3">Job Position</th>
                          <th className="px-5 py-3">Date Applied</th>
                          <th className="px-5 py-3">Status</th>
                          <th className="px-5 py-3 text-right">Action</th>
                        </tr>
                      </thead>

                      <tbody>
                        {applications.slice(0, 4).map((app) => (
                          <tr
                            key={app._id}
                            onClick={() => navigate(`/jobs/${app.job?._id}`)}
                            className="bg-white cursor-pointer outline outline-1 outline-slate-100 hover:bg-violet-50/50 transition"
                          >
                            <td className="px-5 py-4 text-lg font-bold text-[#2563EB]">
                              {app.job?.company || "Company"}
                            </td>

                            <td className="rounded-l-xl px-5 py-5">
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
                                className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 disabled:opacity-40 disabled:cursor-not-allowed"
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
                    {applications.slice(0, 4).map((app) => (
                      <div
                        key={app._id}
                        onClick={() => navigate(`/jobs/${app.job?._id}`)}
                        className="w-full rounded-xl border border-violet-100 bg-white p-4 shadow-sm"
                      >
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center justify-between gap-3">
                            {/* Left side - Job Position */}
                            <h3 className="text-sm font-bold text-[#15803D]">
                              {getJobTitle(app)}
                            </h3>

                            {/* Right side - Company Name */}
                            <p className="text-lg font-bold text-[#2563EB] text-right">
                              {app.job?.company || "Company"}
                            </p>
                          </div>

                          {/* Date */}
                          <div>
                            <p className="text-sm text-slate-800">
                              Date Applied
                            </p>
                            <p className="mt-1 text-sm font-medium text-slate-700">
                              {getAppliedDate(app)}
                            </p>
                          </div>

                          {/* Status and Withdraw */}
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={`rounded-lg border px-3 py-2 text-sm font-medium ${getStatusStyle(app.status)}`}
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
                              className="rounded-lg cursor-pointer border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100 disabled:opacity-40 "
                            >
                              Withdraw
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default CandidateDashboard;
