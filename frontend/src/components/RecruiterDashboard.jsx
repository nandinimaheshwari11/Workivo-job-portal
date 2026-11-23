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

            <h2 className="text-2xl font-bold text-slate-900 mt-2">12</h2>
          </div>

          {/* Total Applications */}
          <div className="bg-purple-50 rounded-xl border p-4">
            <div className="flex items-center gap-2">
              <FileText size={21} className="text-blue-600" />

              <p className="text-sm text-slate-500">Total Applications</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-2">48</h2>
          </div>

          {/* Interviews Scheduled */}
          <div className="bg-orange-50 rounded-xl border p-4">
            <div className="flex items-center gap-2">
              <CalendarCheck size={21} className="text-blue-600" />

              <p className="text-sm text-slate-500">Interviews Scheduled</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-2">8</h2>
          </div>

          {/* Hired Candidates */}
          <div className="bg-green-50 rounded-xl border p-4">
            <div className="flex items-center gap-2">
              <UserCheck size={21} className="text-blue-600" />

              <p className="text-sm text-slate-500">Hired Candidates</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-2">5</h2>
          </div>
        </div>

        {/* Recent Jobs */}
        <div className="mt-6 rounded-2xl border border-blue-100 bg-white p-3 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-800">Recent Jobs</h2>
              <p className="mt-1 text-sm text-slate-500">
                Your latest job postings
              </p>
            </div>

            <button
              onClick={() => navigate("/my-jobs")}
              className="text-sm font-semibold cursor-pointer text-blue-600 hover:text-blue-800"
            >
              View all
            </button>
          </div>

          {jobs.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-5 text-center text-slate-500">
              No jobs posted yet.
            </p>
          ) : (
            <div className="space-y-1.5">
              {/*make card for each job */}
              {jobs.slice(0, 5).map((job) => (
                <div
                  key={job._id}
                  onClick={() => navigate(`/jobs/${job._id}`)}
                  className="grid grid-cols-1 cursor-pointer items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 bg-blue-50/50 hover:shadow-md md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,0.9fr)_auto]"
                >
                  {/* Job title and company */}
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                      <BriefcaseBusiness size={23} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="break-words font-semibold text-slate-800">
                        {job.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {job.company}
                      </p>
                    </div>
                  </div>

                  {/* Location and job type */}
                  <div>
                    <p className="text-sm text-slate-600">
                      <MapPin size={15} className="mr-1 inline" />
                      {job.location}
                    </p>

                    <span className="mt-2 inline-block rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-700">
                      {job.jobType}
                    </span>
                  </div>

                  {/* Salary and posting date */}
                  <div>
                    <p className="font-semibold text-slate-800">
                      {job.salary ? `₹${job.salary}` : "Not disclosed"}
                    </p>

                    <p className="mt-2 text-xs text-slate-500">
                      {job.createdAt
                        ? `Posted ${new Date(job.createdAt).toLocaleDateString("en-IN")}`
                        : "Recently posted"}
                    </p>
                  </div>

                  {/* More options */}
                  <button
                    onClick={() => navigate(`/my-jobs`)}
                    className="justify-self-end rounded-lg px-3 py-2 text-xl text-slate-500 hover:bg-blue-100 hover:text-blue-700"
                    title="View job"
                  ></button>
                </div>
              ))}
            </div>
          )}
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
                      Accept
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
                  </div>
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
