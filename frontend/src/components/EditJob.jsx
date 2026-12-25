import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [jobType, setJobType] = useState("");
  const [jobTypeOpen, setJobTypeOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    jobTitle: "",
    companyName: "",
    location: "",
    jobType: "",
    salary: "",
    experience: "",
    skills: "",
    description: "",
    requirement: "",
  });
  useEffect(() => {
    const getJob = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://workivo-backend-myni.onrender.com/jobs/${id}`,
          {
            credentials: "include",
          },
        );

        const data = await response.json();

        if (response.ok && data.success) {
          const job = data.job;

          setFormData({
            jobTitle: job.title || "",
            companyName: job.company || "",
            location: job.location || "",
            jobType: job.jobType || "",
            salary: job.salary ?? "",
            experience: job.experience || "",
            skills: Array.isArray(job.skills)
              ? job.skills.join(", ")
              : job.skills || "",
            description: job.description || "",
            requirement: job.requirement || "",
          });

          setJobType(job.jobType || "");
        } else {
          toast.error(data.message || "Unable to load job");
        }
      } catch (error) {
        toast.error("Unable to connect server");
      } finally {
        setLoading(false);
      }
    };

    getJob();
  }, [id]);
  const handleSumbit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const response = await fetch(
        `https://workivo-backend-myni.onrender.com/jobs/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          //old value get use title and comapny name bcz  it is different from model
          body: JSON.stringify({
            ...formData,
            title: formData.jobTitle,
            company: formData.companyName,
          }),
        },
      );
      const data = await response.json();
      if (response.ok && data.success) {
        toast.success("job updated succesfully");

        navigate("/my-jobs", {
          state: {
            successMessage: "Update Job Successfully",
          },
        });
      } else {
        toast.error(data.message || "Job Update failed");
      }
    } catch (error) {
      console.error("Job update error:", error);
      toast.error("unable to connect server");
    } finally {
      //manage update job
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen ">
      {/*Header*/}
      <RecruiterHeader setMenuOpen={setMenuOpen} />
      {/*Sidebar*/}
      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {/*Main Content*/}
      <main className="sm:ml-60 p-4 sm:p-6">
        {/*post Job contain*/}
        <div className="bg-white rounded-2xl p-5  sm:p-8">
          {/*Heading*/}
          <div className="mb-6  text-center">
            <h1 className="text-2xl sm:text-4xl font-bold text-blue-700">
              Edit Your Job
            </h1>
          </div>
          {error && (
            <p className="mb-4 text-center text-sm text-red-600">{error}</p>
          )}
          <form onSubmit={handleSumbit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/*Job Title*/}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Job Title*
                </label>
                <input
                  name="jobTitle"
                  placeholder="Field name.."
                  value={formData.jobTitle}
                  onChange={(e) =>
                    setFormData({ ...formData, jobTitle: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus-blue-500"
                />
              </div>
              {/*Company Name */}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Company Name*
                </label>
                <input
                  type="text"
                  name="companyName"
                  placeholder="Company Name.."
                  value={formData.companyName}
                  onChange={(e) =>
                    setFormData({ ...formData, companyName: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus-blue-500"
                />
              </div>
            </div>
            {/*Location*/}
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Location*
                </label>
                <input
                  type="text"
                  placeholder="Location"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus-blue-500"
                />
              </div>
              {/*Job Type*/}
              <div className="relative">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Job Type
                </label>

                <button
                  type="button"
                  onClick={() => setJobTypeOpen(!jobTypeOpen)}
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-white text-left flex items-center justify-between focus:border-blue-500"
                >
                  <span
                    className={jobType ? "text-slate-900" : "text-slate-400"}
                  >
                    {jobType || "Select job type"}
                  </span>

                  <span className="text-slate-500">⌄</span>
                </button>

                {jobTypeOpen && (
                  <div className="absolute left-0 right-0 mt-2 bg-white border border-slate-200 rounded-lg shadow-lg z-20 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => {
                        setJobType("Full-Time");
                        setFormData({ ...formData, jobType: "Full-Time" });
                        setJobTypeOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-blue-50"
                    >
                      Full Time
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setJobType("Part-Time");
                        setFormData({ ...formData, jobType: "Part-Time" });
                        setJobTypeOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-blue-50"
                    >
                      Part Time
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setJobType("Internship");
                        setFormData({ ...formData, jobType: "Internship" });
                        setJobTypeOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-blue-50"
                    >
                      Internship
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setJobType("Contract");
                        setFormData({ ...formData, jobType: "Contract" });
                        setJobTypeOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-blue-50"
                    >
                      Contract
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/*salary*/}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Salary*
                </label>
                <input
                  type="text"
                  placeholder="Salary"
                  value={formData.salary}
                  onChange={(e) =>
                    setFormData({ ...formData, salary: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus-blue-500"
                />
              </div>
              {/*Experience */}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Experience*
                </label>
                <input
                  name="experience"
                  type="text"
                  placeholder="Experience Require"
                  value={formData.experience}
                  onChange={(e) =>
                    setFormData({ ...formData, experience: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus-blue-500"
                />
              </div>
            </div>
            {/* Skills Required */}
            <div className="mt-5">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Skills Required*
              </label>

              <input
                name="skills"
                type="text"
                placeholder="e.g. React, JavaScript, Node.js"
                value={formData.skills}
                onChange={(e) =>
                  setFormData({ ...formData, skills: e.target.value })
                }
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>
            {/* Description & Requirements */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Job Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Job Description*
                </label>

                <textarea
                  name="description"
                  rows="5"
                  placeholder="Describe the job role, responsibilities..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 resize-none"
                ></textarea>
              </div>

              {/* Requirements */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Requirements*
                </label>

                <textarea
                  name="requirement"
                  rows="5"
                  placeholder="Enter required skills, qualifications..."
                  value={formData.requirement}
                  onChange={(e) =>
                    setFormData({ ...formData, requirement: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 resize-none"
                ></textarea>
              </div>
            </div>
            <div className="mt-6 flex justify-center">
              <button
                type="submit"
                disabled={loading}
                className="hover:bg-green-600 bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg"
              >
                {loading ? "Updating..." : "Update Job"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
export default EditJob;
