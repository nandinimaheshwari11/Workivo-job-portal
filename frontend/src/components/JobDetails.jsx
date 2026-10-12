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
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

function JobDetails() {
  const navigate = useNavigate();
  const location = useLocation();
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
        if (response.ok && data.success) {
          setJob(data.job);
        } else {
          setError(data.message || "Job not found");
        }
      } catch (error) {
        setError("unable to connect server");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);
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
        <button
          onClick={() => navigate(-1)}
          className="mb-1 shrink-0 rounded-lg bg-blue-600 px-2 py-2 text-xs font-semibold text-white hover:bg-blue-700 sm:px-4 sm:text-sm"
        >
          Back
        </button>

        {/*Main job card*/}
        <div className="rounded-2xl border-t-4 border-blue-600 bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-cenetr">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-blue-50">
              <Briefcase size={38} className="text-blue-600" />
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
            <div className="rounded-2xl bg-blue-50 px-4 py-4">
              <p className="flex items-center gap-1 text-xl font-bold text-blue-700">
                <IndianRupee size={20} />
                {job.salary || "Not disclosed"}
              </p>
              <p className="mt-1 text-sm text-slate-500">Salary</p>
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
          <div className="mt-6 rounded-xl bg-blue-50 px-4 py-3 font-semibold text-blue-700">
            <ClipboardCheck size={19} className="mr-2 inline" />
            Requirements
          </div>
          <p className="mt-3 whitespace-pre-line leading-7 text-slate-600">
            {job.requirement || "No addition requirements provided"}
          </p>
        </div>
      </div>
    </div>
  );
}
export default JobDetails;
