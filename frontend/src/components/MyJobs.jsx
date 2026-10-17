import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BriefcaseBusiness, MapPin, ArrowLeft, Search } from "lucide-react";
import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";
import { apiFetch } from "../api";

function MyJobs() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTitle, setSearchTitle] = useState("");

  useEffect(() => {
    const getJobs = async () => {
      try {
        const response = await apiFetch("/jobs/myjobs");
        const data = await response.json();

        if (response.ok && data.success) {
          setJobs(data.jobs || []);
        } else {
          console.log(data.message || "Unable to fetch jobs");
        }
      } catch (error) {
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };

    getJobs();
  }, []);
  const handleDelete = async (id) => {
    try {
      const response = await apiFetch(`/jobs/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setJobs((prevJobs) => prevJobs.filter((job) => job._id !== id));
        setError("");
      } else {
        setError(data.message || "Job delete failed");
      }
    } catch (error) {
      console.error("Job delete error:", error);
      setError("Unable to connect server");
    }
  };

  const handleSearch = async () => {
    if (!searchTitle.trim()) {
      setError("Please enter a job title");
      return;
    }

    try {
      const response = await apiFetch(
        `/jobs/search?title=${encodeURIComponent(searchTitle.trim())}`,
        {
          method: "GET",
        },
      );

      const data = await response.json();

      if (response.ok && data.success) {
        setJobs(data.jobs || []);
        setError("");
      } else {
        setJobs([]);
        setError(data.message || "Job Not Found");
      }
    } catch (error) {
      console.error("Job Search error:", error);
      setError("Unable to connect server");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <RecruiterHeader setMenuOpen={setMenuOpen} />

      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="p-4 sm:ml-60 sm:p-6">
        {/* Page heading */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <button
              onClick={() => navigate("/recruiter-dashboard")}
              className="mb-3 flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              <ArrowLeft size={18} />
              Back to Dashboard
            </button>

            <h1 className="text-3xl font-bold text-slate-900">My Jobs</h1>
            <p className="mt-2 text-sm text-slate-500">
              View and manage all your job postings.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 lg:flex-row">
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-blue-400 px-4 py-3">
            <input
              type="text"
              placeholder="Search Job by Title..."
              value={searchTitle}
              onChange={(e) => setSearchTitle(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
          <button
            onClick={(e) => {
              handleSearch();
            }}
            className="flex items-center cursor-pointer justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <Search className="h-5 w-5" />
            Search
          </button>
        </div>
        <br />
        {/* Job count */}
        {!loading && (
          <p className="mb-4 text-sm text-slate-600">
            Total jobs: <span className="font-bold">{jobs.length}</span>
          </p>
        )}

        {/* Loading */}
        {loading ? (
          <p className="rounded-xl bg-white p-8 text-center text-slate-500">
            Loading your jobs...
          </p>
        ) : jobs.length === 0 ? (
          /* Empty state */
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <BriefcaseBusiness size={42} className="mx-auto text-slate-400" />
            <h2 className="mt-4 text-lg font-bold text-slate-800">
              No jobs posted yet
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Your job postings will appear here.
            </p>
          </div>
        ) : (
          /* All job cards */
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {jobs.map((job) => (
              <div
                key={job._id}
                onClick={() =>
                  navigate(`/jobs/${job._id}`, {
                    state: { from: "/my-jobs" },
                  })
                }
                className="cursor-pointer rounded-xl border border-blue-100 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <BriefcaseBusiness size={24} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="break-words text-lg font-bold text-slate-800">
                      {job.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">{job.company}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600">
                  <span>
                    <MapPin size={16} className="mr-1 inline" />
                    {job.location}
                  </span>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                    {job.jobType}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                  <p className="font-semibold text-slate-800">
                    {job.salary ? `₹${job.salary}` : "Not disclosed"}
                  </p>

                  <p className="text-xs text-slate-400">
                    {job.createdAt
                      ? `Posted ${new Date(job.createdAt).toLocaleDateString("en-IN")}`
                      : "Recently posted"}
                  </p>
                </div>

                <div className="mt-2 flex justify-end gap-3 boader-t border-gray-200 pt-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/edit-job/${job._id}`);
                    }}
                    className="rounded-lg border-blue-600 px-4 py-2 text-sm font-semibold text-green-600 bg-blue-50 hover:bg-blue-100 cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleDelete(job._id);
                    }}
                    className="rounded-lg border-blue-600 px-4 py-2 text-sm font-semibold text-red-600 bg-blue-50  hover:bg-blue-100 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default MyJobs;
