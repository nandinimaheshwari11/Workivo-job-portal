import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BriefcaseBusiness, Pencil, Trash2 } from "lucide-react";
import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";
import { apiFetch } from "../api";

function MyJobs() {
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const getJobs = async () => {
      try {
        const response = await apiFetch("/jobs/myjobs");
        const data = await response.json();

        if (response.ok && data.success) {
          setJobs(data.jobs || []);
        } else {
          setError(data.message || "Unable to fetch jobs");
        }
      } catch (error) {
        console.log(error.message);
        setError("Unable to connect server");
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

  return (
    <div className="min-h-screen bg-[#f7fbff]">
      <RecruiterHeader setMenuOpen={setMenuOpen} />

      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="p-4 sm:ml-60 sm:p-6 lg:p-8">
        {/* Page Heading */}
        <div className="mb-7 flex flex-col items-center justify-center text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#202052]">
            My Jobs
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            View and manage all your job postings.
          </p>
        </div>
        {/* Error */}
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
            Loading your jobs...
          </div>
        ) : jobs.length === 0 ? (
          /* Empty State */
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <BriefcaseBusiness size={45} className="mx-auto text-blue-400" />
            <h2 className="mt-4 text-lg font-bold text-slate-800">
              No jobs posted yet
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Your job postings will appear here.
            </p>
            <button
              onClick={() => navigate("/post-job")}
              className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Post Your First Job
            </button>
          </div>
        ) : (
          /* Jobs Table */
          <div className="overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4">
              <h2 className="font-bold text-slate-800">All Job Postings</h2>
              <p className="mt-1 text-xs text-slate-500">
                Manage your posted jobs from here.
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead>
                    <tr className="bg-blue-50 text-sm text-slate-600">
                      <th className="px-6 py-4 font-semibold">Job Position</th>
                      <th className="px-6 py-4 font-semibold">Posted Date</th>
                      <th className="px-6 py-4 text-center font-semibold">
                        Edit
                      </th>
                      <th className="px-6 py-4 text-center font-semibold">
                        Delete
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {jobs.map((job) => (
                      <tr
                        key={job._id}
                        className="hover:bg-blue-50/40 transition"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-voilet-400">
                              {job.title}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-600">
                          {job.createdAt
                            ? new Date(job.createdAt).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                },
                              )
                            : "Recently posted"}
                        </td>

                        <td className="px-6 py-5 text-center">
                          <button
                            onClick={() => navigate(`/edit-job/${job._id}`)}
                            className="inline-flex items-center gap-2 rounded-lg border border-blue-200 cursor-pointer bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                          >
                            <Pencil size={15} />
                            Edit
                          </button>
                        </td>

                        <td className="px-6 py-5 text-center">
                          <button
                            onClick={() => handleDelete(job._id)}
                            className="inline-flex items-center cursor-pointer gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                          >
                            <Trash2 size={15} />
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default MyJobs;
