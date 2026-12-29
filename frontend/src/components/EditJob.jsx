import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { MapPin, ChevronDown, Save, IndianRupee, Clock3 } from "lucide-react";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [jobType, setJobType] = useState("");
  const [jobTypeOpen, setJobTypeOpen] = useState(false);
  const [loading, setLoading] = useState(false);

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

      try {
        const response = await fetch(
          `https://workivo-backend-myni.onrender.com/jobs/${id}`,
          { credentials: "include" },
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSumbit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        `https://workivo-backend-myni.onrender.com/jobs/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            ...formData,
            title: formData.jobTitle,
            company: formData.companyName,
          }),
        },
      );

      const data = await response.json();

      if (response.ok && data.success) {
        toast.success("Job updated successfully");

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
      toast.error("Unable to connect server");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 placeholder:text-slate-400";

  const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen bg-slate-50">
      <RecruiterHeader setMenuOpen={setMenuOpen} />

      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="p-4 sm:ml-60 sm:p-6 lg:p-8">
        {/* Top Heading */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Update Job Posting
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review and update your job details
          </p>
        </div>

        {/* Split Layout */}

        <div className="overflow-visible rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 text-center px-5 py-5 sm:px-7">
            <h2 className="text-lg font-bold text-slate-800">
              Job Information
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Update the details below and save your changes.
            </p>
          </div>

          {loading && !formData.jobTitle ? (
            <div className="p-12 text-center text-sm text-slate-500">
              Loading job details...
            </div>
          ) : (
            <form onSubmit={handleSumbit} className="space-y-6 p-5 sm:p-7">
              {/* Basic Information */}
              <section>
                <h3 className="mb-4 text-sm font-bold text-blue-700">
                  01. Basic Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Job Title*</label>
                    <input
                      name="jobTitle"
                      required
                      placeholder="Frontend Developer"
                      value={formData.jobTitle}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Company Name*</label>
                    <input
                      name="companyName"
                      required
                      placeholder="Company name"
                      value={formData.companyName}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Location*</label>
                    <div className="relative">
                      <MapPin
                        size={17}
                        className="absolute left-3 top-3.5 text-slate-400"
                      />
                      <input
                        name="location"
                        required
                        placeholder="Job location"
                        value={formData.location}
                        onChange={handleChange}
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label className={labelClass}>Job Type*</label>

                    <button
                      type="button"
                      onClick={() => setJobTypeOpen(!jobTypeOpen)}
                      className={`${inputClass} flex items-center justify-between text-left`}
                    >
                      <span
                        className={
                          jobType ? "text-slate-800" : "text-slate-400"
                        }
                      >
                        {jobType || "Select job type"}
                      </span>
                      <ChevronDown size={17} />
                    </button>

                    {jobTypeOpen && (
                      <div className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
                        {[
                          "Full-Time",
                          "Part-Time",
                          "Internship",
                          "Contract",
                        ].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => {
                              setJobType(type);
                              setFormData({
                                ...formData,
                                jobType: type,
                              });
                              setJobTypeOpen(false);
                            }}
                            className="w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-blue-50"
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </section>

              <div className="border-t border-slate-100" />

              {/* Salary & Experience */}
              <section>
                <h3 className="mb-4 text-sm font-bold text-blue-700">
                  02. Salary & Experience
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Salary*</label>
                    <div className="relative">
                      <IndianRupee
                        size={17}
                        className="absolute left-3 top-3.5 text-slate-400"
                      />
                      <input
                        name="salary"
                        type="number"
                        min="0"
                        required
                        placeholder="50000"
                        value={formData.salary}
                        onChange={handleChange}
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Experience*</label>
                    <div className="relative">
                      <Clock3
                        size={17}
                        className="absolute left-3 top-3.5 text-slate-400"
                      />
                      <input
                        name="experience"
                        required
                        placeholder="0-2 Years"
                        value={formData.experience}
                        onChange={handleChange}
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>
                </div>
              </section>

              <div className="border-t border-slate-100" />

              {/* Skills */}
              <section>
                <h3 className="mb-4 text-sm font-bold text-blue-700">
                  03. Required Skills
                </h3>

                <label className={labelClass}>Skills*</label>
                <input
                  name="skills"
                  required
                  placeholder="React, JavaScript, Node.js"
                  value={formData.skills}
                  onChange={handleChange}
                  className={inputClass}
                />
                <p className="mt-2 text-xs text-slate-400">
                  Separate multiple skills using commas.
                </p>
              </section>

              <div className="border-t border-slate-100" />

              {/* Description */}
              <section>
                <h3 className="mb-4 text-sm font-bold text-blue-700">
                  04. Job Description
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Job Description*</label>
                    <textarea
                      name="description"
                      rows="4"
                      required
                      placeholder="Describe the job role and responsibilities..."
                      value={formData.description}
                      onChange={handleChange}
                      className={`${inputClass} resize-y`}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Requirements*</label>
                    <textarea
                      name="requirement"
                      rows="4"
                      required
                      placeholder="Enter required skills and qualifications..."
                      value={formData.requirement}
                      onChange={handleChange}
                      className={`${inputClass} resize-y`}
                    />
                  </div>
                </div>
              </section>
              {/* Footer Buttons */}
              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => navigate("/my-jobs")}
                  className="rounded-lg border border-slate-200 cursor-pointer px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center cursor-pointer gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-800 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-blue-100 transition hover:opacity-90 disabled:opacity-60"
                >
                  <Save size={17} />
                  {loading ? "Updating..." : "Save Changes"}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}

export default EditJob;
