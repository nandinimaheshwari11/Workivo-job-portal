import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Briefcase,
  MapPin,
  IndianRupee,
  FileText,
  ClipboardCheck,
  Target,
  UserRound,
  Building2,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
function JobDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState("");
  const role = localStorage.getItem("role");
  const [companyProfile, setCompanyProfile] = useState(null);
  //get id from URL
  const { id } = useParams();
  //store job data
  const [job, setJob] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  //fetch selected job from backend
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await fetch(`http://localhost:8080/jobs/${id}`);

        const data = await response.json();

        console.log("Job Details:", data);

        if (response.ok && data.success) {
          setJob(data.job);
        } else {
          toast.error(data.message || "Unable to fetch job");
        }
      } catch (error) {
        console.error("Fetch Job Error:", error);
        toast.error("Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);
  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const recruiterId =
          typeof job?.createdBy === "object"
            ? job.createdBy?._id
            : job?.createdBy;

        if (!recruiterId) {
          console.log("Recruiter ID not found:", job);
          return;
        }
        console.log("Recruiter ID:", recruiterId);
        const response = await fetch(
          `http://localhost:8080/company/${recruiterId}`,
        );
        console.log("Company API Status:", response.status);
        const data = await response.json();

        console.log("Company Profile Data:", data);

        if (response.ok && data.success) {
          setCompanyProfile(data.company);
        } else {
          console.log("Company fetch failed:", data.message);
        }
      } catch (error) {
        console.log("Company fetch error:", error);
      }
    };

    if (job) {
      fetchCompany();
    }
  }, [job]);
  const handleApply = async () => {
    // Check login first
    if (!role) {
      toast.error("Please login first!");
      setTimeout(() => navigate("/LandingPage"), 1000);
      return;
    }

    // Check candidate role
    if (role !== "candidate") {
      toast.error("Only candidates can apply for jobs!");
      return;
    }

    // Check resume
    if (!resume) {
      toast.error("Please upload your resume first!");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);

    try {
      const response = await fetch(
        `http://localhost:8080/applications/${id}/apply`,
        {
          method: "POST",
          credentials: "include",
          body: formData,
        },
      );

      const data = await response.json();

      if (response.ok) {
        toast.success("Job Successfully Applied!");
        setResume(null);
      } else {
        toast.error(data.message || "Firstly Login in Workivo!");
      }
    } catch (error) {
      console.error("Apply Error:", error);
      toast.error("Unable to submit application!");
    }
  };
  if (loading) {
    return (
      <p className="p-8 text-center text-slate-600">Loading job details</p>
    );
  }
  if (error || !job) {
    return (
      <p className="p-8 text-center text-red-600">{error || "job not found"}</p>
    );
  }
  return (
    <div
      className="min-h-screen bg-slate-50 px-4 py-6 sm
    :px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          {/* Workivo Logo */}
          <div className="px-4 py-4 flex items-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1747b8]!text-[#ffffff] text-2xl font-bold flex items-center justify-center">
              W
            </div>
            <span className="text-2xl font-bold text-[#1554c7] ml-0.5">
              orkivo
            </span>
          </div>

          {/* Back Button - Right Side */}
          <button
            onClick={() => navigate(-1)}
            className="shrink-0 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700 sm:px-4 sm:text-sm"
          >
            Back
          </button>
        </div>
        {/*Main job card*/}
        <div className="rounded-2xl border-t-4 border-blue-600 bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-cenetr">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-blue-200">
              <Briefcase size={35} className="text-blue-600" />
            </div>
            <div className="min-w-0 flex-1 ">
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {job.title}
              </h1>
              <p className="mt-2 text-lg font-semibold text-slate-700">
                {job.company}
              </p>
              <p className="mt-3 flex items-center gap-2 text-slate-500">
                <MapPin size={18} />
                {job.location}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-blue-50 px-4 py-2 text-sm text-blue-700">
              <Briefcase size={16} className="me-2 inline" />
              {job.jobType}
            </span>
            <span className="rounded-full bg-blue-50 px-4 py-2 text-sm text-blue-700">
              {job.experience || "Experience not specified"}
            </span>
          </div>
        </div>
        {/* Salary Card */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
          <div className="flex items-center justify-between p-5 sm:p-6">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Salary Package
              </p>

              <div className="mt-2 flex items-center gap-2">
                <IndianRupee size={24} className="text-blue-600" />

                <h2 className="text-2xl font-bold text-slate-900">
                  {job.salary || "Not disclosed"}
                </h2>
              </div>

              <p className="mt-1 text-xs text-slate-500">
                Expected compensation for this position
              </p>
            </div>
          </div>

          <div className="h-1 w-full bg-blue-600"></div>
        </div>
        {/*Eligibility Card*/}
        <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-4 flex items-center gap-4">
            <div className="roubded-full bg-blue-100 p-3 text-blue-600">
              <UserRound size={25} />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Eligibility</h2>
          </div>
          <p className="text-slate-600">
            {job.experience || "please Check the job requirements"}
          </p>
        </div>
        {/*Detail card*/}
        <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-4 flex items-center gap-4">
            <div className="rounded-full bg-blue-100 p-3 text-blue-600">
              <FileText size={25} />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Details</h2>
          </div>

          <p className="leading-7 text-slate-600">
            {job.company} is hiring for {job.title}.
          </p>
        </div>
        {/*job description card*/}
        <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-4 flex items-center gap-4">
            <div className="rounded-full bg-blue-100 p-3 text-blue-600">
              <ClipboardCheck size={25} />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              {" "}
              Job Description
            </h2>
          </div>
          <p className="whitespace-pre-line leading-7 text-slate-600">
            {job.description || " No description provided"}
          </p>
          {/*skills*/}
          <div className="mt-6 riunded-xl bg-blue-50 px-4 py-3 font-semibold text-blue-700">
            <Target size={19} className="mr-2 inline" />
            Required Skills
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600 marker:text-blue-600">
            {Array.isArray(job.skills) && job.skills.length > 0 ? (
              job.skills.map((skill, index) => <li key={index}>{skill}</li>)
            ) : (
              <li>No skills specified</li>
            )}
          </ul>
          <div className="mt-6  rounded-xl bg-blue-50 px-4 py-3 font-semibold text-blue-700">
            <ClipboardCheck size={19} className="mr-2 inline" />
            Requirements
          </div>
          <p className="mt-3 whitespace-pre-line leading-7 text-slate-600">
            {job.requirement || "No addition requirements provided"}
          </p>
        </div>

        {/* About Company */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Header */}
          <div className="border-b border-slate-100 bg-gradient-to-r from-blue-50 to-white px-6 py-5">
            <h2 className="text-xl font-bold text-slate-900">
              About the Company
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Get to know your potential workplace
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {companyProfile ? (
              <>
                {/* Company Identity */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-blue-100 bg-blue-50">
                    {companyProfile.logo ? (
                      <img
                        src={companyProfile.logo}
                        alt="Company Logo"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Building2 size={35} className="text-blue-600" />
                    )}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">
                      {companyProfile.companyName}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-blue-600">
                      {companyProfile.tagline ||
                        "Building opportunities together"}
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                      {companyProfile.industry || "Industry not specified"}
                    </p>
                  </div>
                </div>

                {/* About */}
                <div className="mt-7">
                  <h4 className="text-base font-bold text-slate-900">
                    About Us
                  </h4>
                  <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">
                    {companyProfile.about ||
                      "No company description available."}
                  </p>
                </div>

                {/* Company Information */}
                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    { label: "Location", value: companyProfile.location },
                    {
                      label: "Company Size",
                      value: companyProfile.companySize,
                    },
                    {
                      label: "Founded Year",
                      value: companyProfile.foundedYear,
                    },
                    {
                      label: "Company Type",
                      value: companyProfile.companyType,
                    },
                    { label: "Email", value: companyProfile.email },
                    { label: "Phone", value: companyProfile.phone },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl bg-slate-50 p-4"
                    >
                      <p className="text-xs font-medium text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                        {item.value || "Not specified"}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Specialties */}
                {companyProfile.specialties?.length > 0 && (
                  <div className="mt-7">
                    <h4 className="mb-3 text-base font-bold text-slate-900">
                      Specialties
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {companyProfile.specialties.map((item, index) => (
                        <span
                          key={index}
                          className="rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <p className="py-6 text-center text-sm text-slate-500">
                Company profile not available.
              </p>
            )}
          </div>
        </div>
        {role !== "recruiter" && (
          <div className="mt-5 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
            <h2 className="mb-4 text-xl font-bold text-slate-900">
              Apply for this job
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <label className="cursor-pointer rounded-lg border border-blue-600 px-5 py-2 font-semibold text-blue-700 hover:bg-blue-50">
                Upload Resume
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(e) => setResume(e.target.files[0] || null)}
                />
              </label>

              <span className="text-sm text-slate-600">
                {resume ? resume.name : "No resume selected"}
              </span>

              <button
                onClick={handleApply}
                className="mt-5 w-full rounded-full bg-blue-100 py-4 text-base font-semibold text-blue-800 hover:bg-blue-200 cursor-pointer"
              >
                Apply
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export default JobDetails;
