import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";

import { useState, useEffect } from "react";

import {
  BriefcaseBusiness,
  Plus,
  FileText,
  CalendarCheck,
  ArrowUpRight,
  Users,
  Download,
  Eye,
  Clock3,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { apiFetch } from "../api";

const BACKEND_URL = "https://workivo-backend-myni.onrender.com";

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

        if (response.ok) {
          setJobs(data.jobs || []);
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

        if (response.ok) {
          setApplications(Array.isArray(data) ? data : data.applications || []);
        }
      } catch (error) {
        console.log(error.message);
      }
    };

    getApplications();
  }, []);

  // Update Application Status
  const handleApplicationStatus = async (id, status) => {
    try {
      const response = await apiFetch(`/applications/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (response.ok) {
        if (status === "Rejected") {
          setApplications((prev) => prev.filter((app) => app._id !== id));

          toast.success("Application rejected successfully!");
        } else {
          setApplications((prev) =>
            prev.map((app) =>
              app._id === id ? { ...app, status: "Shortlisted" } : app,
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

  // Resume Download
  const downloadResume = (applicationId) => {
    window.open(
      `${BACKEND_URL}/applications/${applicationId}/resume`,
      "_blank",
    );
  };
  // Accept / Reject buttons
  const StatusActions = ({ app, mobile = false }) => (
    <div className={`flex items-center gap-2 ${mobile ? "w-full" : ""}`}>
      <button
        onClick={() => updateStatus(app._id, "Shortlisted")}
        disabled={app.status === "Shortlisted"}
        className={`${
          mobile ? "flex-1" : ""
        } px-3 py-1.5 rounded-lg text-xs cursor-pointer font-semibold border transition ${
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
        } px-3 py-1.5 rounded-lg cursor-pointer text-xs font-semibold border transition bg-red-50 text-red-600 border-red-200 hover:bg-red-100`}
      >
        ✕ Reject
      </button>
    </div>
  );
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
  // View Candidate Profile
  const viewProfile = (candidateId) => {
    if (!candidateId) {
      toast.error("Candidate profile not available");
      return;
    }

    navigate(`/candidate-profile/${candidateId}`);
  };

  // Statistics
  const shortlisted = applications.filter(
    (app) => app.status === "Shortlisted",
  ).length;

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
      title: "Pending Applications",
      value: applications.filter((app) => app.status === "Applied").length,
      icon: Clock3,
      color: "text-orange-600",
      bg: "bg-orange-50",
      border: "border-orange-100",
    },
  ];

  // Recent 4 Applications
  const recentApplications = applications.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#f7fbff]">
      <RecruiterHeader setMenuOpen={setMenuOpen} />

      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="sm:ml-60 min-h-screen pt-10 p-4 sm:p-6 lg:p-6">
        {/* Welcome Section */}
        <div className="mb-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col items-center justify-center text-center w-full">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#202052]">
              Welcome back!
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Here's what's happening with your jobs and applications.
            </p>
          </div>

          <button
            onClick={() => navigate("/post-job")}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-3 py-2 text-sm font-semibold text-white shadow-md shadow-blue-200 hover:bg-[#1747b8] transition"
          >
            <Plus size={16} />
            Job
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
            <div className="text-center sm:text-left">
              <h2 className="text-lg font-bold text-[#202052]">
                Recent Applications
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Manage your latest candidate applications.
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

          {/* Loading / Empty State */}
          {loading && applications.length === 0 ? (
            <div className="py-14 text-center text-slate-500 text-sm">
              Loading applications...
            </div>
          ) : applications.length === 0 ? (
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
                    {recentApplications.map((app) => (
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
                          <p className="font-semibold text-blue-600 text-sm">
                            {app.job?.jobTitle || app.job?.title || "Job"}
                          </p>
                        </td>

                        {/* Status and Actions */}
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  handleApplicationStatus(
                                    app._id,
                                    "Shortlisted",
                                  )
                                }
                                disabled={app.status === "Shortlisted"}
                                className={`px-3 py-1.5 cursor-pointer rounded-lg text-[11px] font-semibold border transition ${
                                  app.status === "Shortlisted"
                                    ? "bg-green-600 text-white border-green-600 cursor-not-allowed"
                                    : "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                                }`}
                              >
                                ✓{" "}
                                {app.status === "Shortlisted"
                                  ? "Accepted"
                                  : "Accept"}
                              </button>

                              <button
                                onClick={() =>
                                  handleApplicationStatus(app._id, "Rejected")
                                }
                                className="px-3 py-1.5 cursor-pointer rounded-lg text-[11px] font-semibold bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition"
                              >
                                ✕ Reject
                              </button>
                            </div>
                          </div>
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
        </section>
      </main>
    </div>
  );
}

export default RecruiterDashboard;
