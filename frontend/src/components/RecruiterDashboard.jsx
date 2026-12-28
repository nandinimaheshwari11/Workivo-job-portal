import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";
import { useState, useEffect } from "react";
import {
  BriefcaseBusiness,
  FileText,
  CalendarCheck,
  UserCheck,
  ArrowUpRight,
  Clock3,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api";

function RecruiterDashboard() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applications, setApplications] = useState([]);

  // Fetch Recruiter Jobs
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

  // Fetch Applications
  useEffect(() => {
    const getApplications = async () => {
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

  // Update Application Status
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

  const shortlisted = applications.filter(
    (app) => app.status === "Shortlisted",
  ).length;

  const hired = applications.filter((app) => app.status === "Hired").length;

  const stats = [
    {
      title: "Total Jobs",
      value: loading ? "..." : jobs.length,
      icon: BriefcaseBusiness,
      color: "text-blue-600",
      bg: "bg-blue-100",
      border: "border-blue-100",
    },
    {
      title: "Total Applications",
      value: applications.length,
      icon: FileText,
      color: "text-violet-600",
      bg: "bg-violet-100",
      border: "border-violet-100",
    },
    {
      title: "Shortlisted",
      value: shortlisted,
      icon: CalendarCheck,
      color: "text-cyan-600",
      bg: "bg-cyan-100",
      border: "border-cyan-100",
    },
    {
      title: "Hired Candidates",
      value: hired,
      icon: UserCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
      border: "border-emerald-100",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f6fb]">
      {/* Header */}
      <RecruiterHeader setMenuOpen={setMenuOpen} />

      {/* Sidebar */}
      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {/* Main Dashboard */}
      <main className="sm:ml-60 min-h-screen p-4 sm:p-6 lg:p-8">
        {/* Welcome Section */}
        <div className="mb-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#7C3AED] mb-2">
              RECRUITER OVERVIEW
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#202052]">
              Welcome back!
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Here's what's happening with your jobs and applications.
            </p>
          </div>

          <button
            onClick={() => navigate("/post-job")}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-200 hover:bg-[#1747b8] transition"
          >
            <BriefcaseBusiness size={18} />
            Post a Job
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className={`rounded-2xl border ${item.border} bg-white p-4 sm:p-5 shadow-sm hover:shadow-md transition`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.bg}`}
                  >
                    <Icon size={22} className={item.color} />
                  </div>

                  <ArrowUpRight size={18} className="text-slate-300" />
                </div>

                <p className="mt-4 text-sm font-medium text-slate-500">
                  {item.title}
                </p>

                <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#202052]">
                  {item.value}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Recent Applications */}
        <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Section Heading */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-[#202052]">
                Recent Applications
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Manage your latest candidate applications.
              </p>
            </div>

            <button
              onClick={() => navigate("/recruiter/applications")}
              className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-violet-600 transition"
            >
              View All
              <ArrowUpRight size={17} />
            </button>
          </div>

          {/* Applications */}
          {applications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 px-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                <Users size={27} className="text-blue-600" />
              </div>

              <h3 className="mt-4 font-semibold text-[#202052]">
                No applications yet
              </h3>

              <p className="mt-1 text-sm text-slate-500 text-center">
                Candidate applications will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {applications.slice(0, 5).map((application) => (
                <div
                  key={application._id}
                  className="p-5 hover:bg-[#f8faff] transition"
                >
                  {/* Candidate Details */}
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 font-bold text-lg">
                        {application.applicant?.username
                          ?.charAt(0)
                          ?.toUpperCase() || "C"}
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-semibold text-[#202052]">
                          {application.applicant?.username || "Candidate"}
                        </h3>

                        <p className="mt-1 break-all text-sm text-slate-500">
                          {application.applicant?.email ||
                            "Email not available"}
                        </p>

                        <div className="mt-2">
                          <span className="text-xs font-semibold text-blue-600">
                            Applied for:
                          </span>

                          <p className="mt-1 text-sm font-medium text-slate-700">
                            {application.job?.title ||
                              application.job?.jobTitle ||
                              "Job"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Status and Date */}
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          application.status === "Shortlisted"
                            ? "bg-blue-100 text-blue-700"
                            : application.status === "Hired"
                              ? "bg-emerald-100 text-emerald-700"
                              : application.status === "Rejected"
                                ? "bg-red-100 text-red-700"
                                : "bg-violet-100 text-violet-700"
                        }`}
                      >
                        {application.status || "Applied"}
                      </span>

                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <Clock3 size={14} />
                        {application.createdAt
                          ? new Date(application.createdAt).toLocaleDateString(
                              "en-IN",
                            )
                          : ""}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      onClick={() =>
                        handleApplicationStatus(application._id, "Shortlisted")
                      }
                      disabled={application.status === "Shortlisted"}
                      className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-600 hover:text-white active:bg-violet-600 disabled:opacity-40 transition"
                    >
                      Shortlist
                    </button>

                    <button
                      onClick={() =>
                        handleApplicationStatus(application._id, "Rejected")
                      }
                      disabled={application.status === "Rejected"}
                      className="rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-600 hover:text-white disabled:opacity-40 transition"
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
                      className="rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-emerald-600 hover:bg-emerald-600 hover:text-white disabled:opacity-40 transition"
                    >
                      Hire
                    </button>

                    <button
                      onClick={() => {
                        window.open(
                          `https://workivo-backend-myni.onrender.com/applications/${application._id}/resume`,
                          "_blank",
                        );
                      }}
                      className="ml-auto rounded-lg bg-[#202052] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition"
                    >
                      View Resume
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default RecruiterDashboard;
