import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Briefcase,
  MapPin,
  IndianRupee,
  FileText,
  ClipboardCheck,
  Target,
  Building2,
  Upload,
  GraduationCap,
  Globe,
} from "lucide-react";
import toast from "react-hot-toast";

const API = "https://workivo-backend-myni.onrender.com";

function JobDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const role = localStorage.getItem("role");

  const [job, setJob] = useState(null);
  const [companyProfile, setCompanyProfile] = useState(null);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applying, setApplying] = useState(false);

  const recruiterId =
    typeof job?.createdBy === "object" ? job?.createdBy?._id : job?.createdBy;

  // Fetch Job Details
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await fetch(`${API}/jobs/${id}`);
        const data = await response.json();

        if (response.ok && data.success) {
          setJob(data.job);
        } else {
          setError(data.message || "Unable to fetch job");
        }
      } catch (error) {
        console.error("Job fetch error:", error);
        setError("Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  // Fetch Company Profile
  useEffect(() => {
    const fetchCompany = async () => {
      try {
        if (!recruiterId) return;

        const response = await fetch(`${API}/company/${recruiterId}`);
        const data = await response.json();

        if (response.ok && data.success) {
          setCompanyProfile(data.company);
        }
      } catch (error) {
        console.log("Company fetch error:", error);
      }
    };

    if (recruiterId) {
      fetchCompany();
    }
  }, [recruiterId]);

  // Apply for Job
  const handleApply = async () => {
    if (!role) {
      toast.error("Please login first!");
      setTimeout(() => navigate("/login-user"), 1000);
      return;
    }

    if (role !== "candidate") {
      toast.error("Only candidates can apply for jobs!");
      return;
    }

    if (!resume) {
      toast.error("Please upload your resume first!");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);

    try {
      setApplying(true);

      const response = await fetch(`${API}/applications/${id}/apply`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Job Successfully Applied!");
        setResume(null);
      } else {
        toast.error(data.message || "Unable to apply for job");
      }
    } catch (error) {
      console.error("Apply Error:", error);
      toast.error("Unable to submit application!");
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f7fbff]">
        <p className="font-semibold text-[#1747b8]">Loading job details...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#f7fbff]">
        <p className="text-red-600 font-medium">{error || "Job not found"}</p>

        <button
          onClick={() => navigate(-1)}
          className="text-[#1747b8] font-semibold"
        >
          Go Back
        </button>
      </div>
    );
  }

  const companyName = companyProfile?.companyName || job.company;

  return (
    <div className="min-h-screen bg-[#f5f8ff]">
      {/* Navbar */}
      <header className="bg-white border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1747b8] text-white text-xl font-bold flex items-center justify-center shadow-md">
              W
            </div>

            <span className="text-2xl font-bold text-[#1554c7]">orkivo</span>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="text-sm font-semibold text-[#1747b8] hover:text-blue-600"
          >
            Back
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] gap-6">
          {/* LEFT COLUMN - UPLOAD RESUME */}
          <aside>
            {role !== "recruiter" && (
              <div
                id="upload-resume"
                className="bg-white rounded-2xl border border-blue-100 shadow-sm p-4"
              >
                <h3 className="text-base font-bold text-[#173b70]">
                  Apply for Job
                </h3>

                <p className="text-xs text-slate-500 mt-1 mb-4">
                  Upload your resume to apply for this opportunity.
                </p>

                <label className="flex items-center justify-center gap-2 border border-dashed border-blue-300 bg-blue-50 rounded-xl p-3 cursor-pointer hover:bg-blue-100 transition">
                  <Upload size={18} className="text-[#2563eb]" />

                  <span className="text-xs font-semibold text-[#1747b8]">
                    Upload Resume
                  </span>

                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => setResume(e.target.files[0] || null)}
                  />
                </label>

                {resume && (
                  <p className="mt-2 text-xs text-green-700 break-all">
                    <FileText size={14} className="inline mr-1" />
                    {resume.name}
                  </p>
                )}

                <button
                  onClick={handleApply}
                  disabled={applying}
                  className="w-full mt-3 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1747b8] py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
                >
                  {applying ? "Applying..." : "Apply Now"}
                </button>
              </div>
            )}
          </aside>

          {/* RIGHT COLUMN - MAIN JOB DETAILS */}
          <section className="min-w-0 space-y-4">
            {/* Job Banner */}
            <div className="bg-white rounded-2xl border border-blue-100 shadow-sm overflow-hidden">
              <div className="relative h-32 bg-gradient-to-r from-[#1747b8] via-[#2563eb] to-[#60a5fa] overflow-hidden">
                <div className="absolute -right-10 -top-20 w-40 h-40 rounded-full border-[35px] border-white/10" />

                <div className="absolute right-32 -bottom-28 w-40 h-40 rounded-full border-[35px] border-white/10" />

                <div className="absolute left-6 bottom-5 flex items-center gap-3 text-white">
                  <div className="w-12 h-12 rounded-xl bg-white p-1 flex items-center justify-center overflow-hidden shadow-md">
                    {companyProfile?.logo ? (
                      <img
                        src={companyProfile.logo}
                        alt={companyName}
                        className="w-full h-full object-contain rounded-lg"
                      />
                    ) : (
                      <span className="text-xl font-bold text-[#1747b8]">
                        {companyName?.charAt(0)?.toUpperCase() || "W"}
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="text-xs text-blue-100">CAREER OPPORTUNITY</p>

                    <p className="font-bold text-lg">Find Your Next Role</p>
                  </div>
                </div>
              </div>

              {/* Job Header Content */}
              <div className="p-5 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#2563eb] mb-2">
                      {job.jobType || "JOB OPENING"}
                    </p>

                    <h1 className="text-2xl sm:text-3xl font-bold text-[#173b70]">
                      {job.title}
                    </h1>

                    <p className="mt-2 text-sm font-semibold text-slate-600">
                      <Building2
                        size={16}
                        className="inline mr-2 text-[#2563eb]"
                      />
                      {companyName}
                    </p>

                    <p className="mt-2 text-xs text-slate-500">
                      <MapPin
                        size={15}
                        className="inline mr-1 text-[#2563eb]"
                      />
                      {job.location || "Location not specified"}
                    </p>
                  </div>

                  <div className="sm:text-right shrink-0">
                    <p className="text-xs text-slate-500">Salary Package</p>

                    <p className="text-2xl font-bold text-[#1747b8] mt-1">
                      {job.salary ? `₹${job.salary}` : "Not disclosed"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Information Boxes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl border border-blue-100 bg-white p-4 text-center shadow-sm">
                <GraduationCap
                  size={20}
                  className="mx-auto text-[#2563eb] mb-2"
                />
                <p className="text-[11px] text-slate-500">Experience Level</p>
                <p className="text-sm font-bold text-[#173b70] mt-1">
                  {job.experience || "Not specified"}
                </p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-white p-4 text-center shadow-sm">
                <Briefcase size={20} className="mx-auto text-[#2563eb] mb-2" />
                <p className="text-[11px] text-slate-500">Job Type</p>
                <p className="text-sm font-bold text-[#173b70] mt-1">
                  {job.jobType || "Not specified"}
                </p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-white p-4 text-center shadow-sm">
                <Globe size={20} className="mx-auto text-[#2563eb] mb-2" />
                <p className="text-[11px] text-slate-500">Work Type</p>
                <p className="text-sm font-bold text-[#173b70] mt-1">
                  {job.workType || "Not specified"}
                </p>
              </div>

              <div className="rounded-xl border border-blue-100 bg-white p-4 text-center shadow-sm">
                <IndianRupee
                  size={20}
                  className="mx-auto text-[#2563eb] mb-2"
                />
                <p className="text-[11px] text-slate-500">Salary</p>
                <p className="text-sm font-bold text-[#173b70] mt-1">
                  {job.salary || "Not disclosed"}
                </p>
              </div>
            </div>

            {/* About Company + Requirements */}
            <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-5">
              {/* About Company and Description */}
              <div className="bg-white rounded-2xl border border-blue-100 shadow-sm p-5 sm:p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-[#2563eb]">
                    <Building2 size={21} />
                  </div>

                  <h2 className="text-lg font-bold text-[#173b70]">
                    About the Company
                  </h2>
                </div>

                <h3 className="font-bold text-[#1747b8] mb-2">{companyName}</h3>

                <p className="text-sm leading-7 text-slate-600">
                  {companyProfile?.about ||
                    companyProfile?.tagline ||
                    `${companyName} is offering an opportunity for the ${job.title} position.`}
                </p>

                {companyProfile?.industry && (
                  <p className="mt-3 text-xs text-slate-500">
                    Industry: {companyProfile.industry}
                  </p>
                )}

                <button
                  onClick={() => navigate(`/company-profile/${recruiterId}`)}
                  disabled={!recruiterId}
                  className="mt-4 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-semibold text-[#1747b8] hover:bg-blue-100 transition disabled:opacity-50"
                >
                  View Company Profile
                </button>

                <div className="border-t border-blue-100 my-6" />

                {/* Job Description */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-[#2563eb]">
                    <FileText size={21} />
                  </div>

                  <h2 className="text-lg font-bold text-[#173b70]">
                    Job Description
                  </h2>
                </div>

                <p className="text-sm leading-7 text-slate-600 whitespace-pre-line">
                  {job.description || "No description provided."}
                </p>

                {/* Required Skills */}
                <div className="mt-6">
                  <h3 className="font-bold text-[#1747b8] mb-3">
                    <Target size={18} className="inline mr-2" />
                    Required Skills
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {Array.isArray(job.skills) && job.skills.length > 0 ? (
                      job.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="rounded-full bg-blue-50 border border-blue-100 px-3 py-1.5 text-xs font-medium text-[#1747b8]"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500">
                        No skills specified
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Requirements */}
              <div className="bg-white rounded-2xl border border-blue-100 shadow-sm p-5 sm:p-6 h-fit">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-[#2563eb]">
                    <ClipboardCheck size={21} />
                  </div>

                  <h2 className="text-lg font-bold text-[#173b70]">
                    Requirements
                  </h2>
                </div>

                <p className="text-sm leading-7 text-slate-600 whitespace-pre-line">
                  {job.requirement || "No additional requirements provided."}
                </p>

                <div className="mt-6 border-t border-blue-100 pt-5">
                  <h3 className="font-bold text-[#1747b8] mb-3">Eligibility</h3>

                  <p className="text-sm leading-7 text-slate-600">
                    {job.experience || "Please check the job requirements."}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default JobDetails;
