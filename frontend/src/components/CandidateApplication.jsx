import { useState, useEffect } from "react";
import CandidateSidebar from "./CandidateSidebar";
import CandidateHeader from "./CandidateHeader";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { apiFetch } from "../api";
import { BriefcaseBusiness, MapPin, CalendarDays, Eye } from "lucide-react";
import toast from "react-hot-toast";
function CandidateApplication() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applications, setApplications] = useState([]);
  const navigate = useNavigate();
  //fetch candidate application
  useEffect(() => {
    const getapplication = async () => {
      try {
        const response = await apiFetch("/applications/myapplications", {
          method: "GET",
        });
        //convert data in js object
        const data = await response.json();
        console.log(data.applications);
        if (response.ok && data.success) {
          setApplications(data.applications || []);
        } else {
          setError(data.message || "unable to fetch application");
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
        //current list filter
        setApplications((prev) =>
          prev.filter((application) => application._id !== id),
        );
      } else {
        toast.error(data.message || "Unable to withdraw application!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Server error. Please try again!");
    }
  };
  return (
    <div className="min-h-screen">
      {/* Header */}
      <CandidateHeader setMenuOpen={setMenuOpen} />

      {/* Sidebar */}
      <CandidateSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main className="p-4 sm:ml-60 sm:p-6">
        <button
          onClick={() => navigate("/candidate-dashboard")}
          className="mb-4 flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>
        <h1 className="text-3xl font-bold text-slate-900">Job Applications</h1>
        <p className="mt-2 mb-6 text-sm text-slate-500">
          View applied job applications .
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
              Your applied job applications will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/*create card in loop with map (each element) */}
            {applications.map((application) => {
              const job = application.job;

              return (
                <div
                  onClick={() => navigate(`/jobs/${job?._id}`)}
                  disabled={!job?._id}
                  key={application._id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md cursor-pointer"
                >
                  {/* Job title and status */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-bold text-slate-800">
                        {job?.title || "Job Title"}
                      </h2>

                      <p className="mt-1 text-sm text-slate-500">
                        {job?.company || "Company"}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        application.status === "Applied"
                          ? "bg-blue-100 text-blue-700"
                          : application.status === "Shortlisted"
                            ? "bg-green-100 text-green-700"
                            : application.status === "Rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {application.status}
                    </span>
                  </div>

                  {/* Job details */}
                  <div className="mt-5 space-y-3 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <BriefcaseBusiness size={17} className="text-blue-500" />
                      {job?.jobType || "Job type not specified"}
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin size={17} className="text-blue-500" />
                      {job?.location || "Location not specified"}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-700">₹</span>
                      {job?.salary
                        ? `${job.salary} / year`
                        : "Salary not specified"}
                    </div>

                    <div className="flex items-center gap-2">
                      <CalendarDays size={17} className="text-blue-500" />
                      Applied on:{" "}
                      {application.createdAt
                        ? new Date(application.createdAt).toLocaleDateString(
                            "en-IN",
                          )
                        : "Date not available"}
                    </div>
                  </div>

                  {/* Withdraw job button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      withdrawApplication(application._id);
                    }}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                  >
                    Withdraw Application
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
export default CandidateApplication;
