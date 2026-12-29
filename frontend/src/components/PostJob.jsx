import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";
import { apiFetch } from "../api";

function PostJob() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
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

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await apiFetch("/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          title: formData.jobTitle,
          company: formData.companyName,
          salary: Number(formData.salary),
          skills: formData.skills
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to post job");
      }

      toast.success("Job posted successfully!");

      setFormData({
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

      navigate("/my-jobs");
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="min-h-screen bg-[#f4f6fb]">
      <RecruiterHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="min-h-screen p-4 pt-24 sm:p-6 sm:pt-24 lg:ml-60 lg:p-8">
        <div className="mx-auto max-w-4xl">
          {/* Heading */}
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Create a New Job Posting
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Add job details and find the right candidates
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
              {/* Basic Information */}
              <section className="mb-8">
                <h3 className="mb-5 text-sm font-bold text-blue-700">
                  01. Basic Information
                </h3>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>Job Title*</label>
                    <input
                      type="text"
                      name="jobTitle"
                      required
                      placeholder="e.g. Frontend Developer"
                      value={formData.jobTitle}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Company Name*</label>
                    <input
                      type="text"
                      name="companyName"
                      required
                      placeholder="Enter company name"
                      value={formData.companyName}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Location*</label>
                    <input
                      type="text"
                      name="location"
                      required
                      placeholder="e.g. Jaipur, Rajasthan"
                      value={formData.location}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Job Type*</label>
                    <select
                      name="jobType"
                      required
                      value={formData.jobType}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select Job Type</option>
                      <option value="Full-Time">Full-Time</option>
                      <option value="Part-Time">Part-Time</option>
                      <option value="Internship">Internship</option>
                      <option value="Contract">Contract</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Salary and Experience */}
              <section className="mb-8">
                <h3 className="mb-5 text-sm font-bold text-blue-700">
                  02. Salary & Experience
                </h3>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>Salary (Per Month)*</label>
                    <input
                      type="number"
                      name="salary"
                      required
                      min="0"
                      placeholder="e.g. 25000"
                      value={formData.salary}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Experience*</label>
                    <input
                      type="text"
                      name="experience"
                      required
                      placeholder="e.g. 0-2 Years"
                      value={formData.experience}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>

              {/* Skills */}
              <section className="mb-8">
                <h3 className="mb-5 text-sm font-bold text-blue-700">
                  03. Required Skills
                </h3>

                <div>
                  <label className={labelClass}>Skills*</label>
                  <input
                    type="text"
                    name="skills"
                    required
                    placeholder="React, JavaScript, HTML, CSS"
                    value={formData.skills}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <p className="mt-2 text-xs text-slate-400">
                    Separate skills using commas.
                  </p>
                </div>
              </section>

              {/* Job Description */}
              <section>
                <h3 className="mb-5 text-sm font-bold text-blue-700">
                  04. Job Description
                </h3>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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

              {/* Submit */}
              <div className="mt-8 flex justify-center border-t border-slate-100 pt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-blue-600 px-10 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {loading ? "Posting..." : "Post Job"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default PostJob;
