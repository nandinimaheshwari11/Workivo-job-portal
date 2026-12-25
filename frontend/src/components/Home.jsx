import { Briefcase, MapPin, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api";
import Footer from "./Footer";
function Home() {
  //store jobs from backend
  const [jobs, setJobs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6;
  const totalPages = Math.ceil(jobs.length / jobsPerPage);
  const startIndex = (currentPage - 1) * jobsPerPage;
  const currentJobs = jobs.slice(startIndex, startIndex + jobsPerPage);

  //check is job fetch or not
  const [loading, setLoading] = useState(true);
  const [searchTitle, setSearchTitle] = useState("");
  const [error, setError] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [role, setRole] = useState(localStorage.getItem("role"));

  useEffect(() => {
    const updateRole = () => {
      setRole(localStorage.getItem("role"));
    };

    window.addEventListener("storage", updateRole);

    return () => window.removeEventListener("storage", updateRole);
  }, []);

  const isLoggedIn = role === "recruiter" || role === "candidate";
  useEffect(() => {
    const getJobs = async () => {
      try {
        const response = await fetch(
          "https://workivo-backend-myni.onrender.com/jobs",
        );
        const data = await response.json();

        if (response.ok && data.success) {
          setJobs(data.jobs);
        } else {
          setError(data.message || "Unable to fetch jobs");
        }
      } catch (error) {
        setError("Unable to connect server");
      } finally {
        setLoading(false);
      }
    };

    getJobs();
  }, []);
  const handleSearch = async () => {
    if (!searchTitle.trim() && !searchLocation.trim()) {
      setError("Please enter a job title or location");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setCurrentPage(1);
      const params = new URLSearchParams();

      if (searchTitle.trim()) {
        params.append("title", searchTitle.trim());
      }

      if (searchLocation.trim()) {
        params.append("location", searchLocation.trim());
      }

      const response = await apiFetch(`/jobs/search?${params.toString()}`, {
        method: "GET",
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setJobs(data.jobs || []);

        if (!data.jobs || data.jobs.length === 0) {
          setError("No jobs found");
        }
      } else {
        setJobs([]);
        setError(data.message || "Job search failed");
      }
    } catch (error) {
      console.error("Job Search error:", error);
      setJobs([]);
      setError("Unable to connect server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-100">
      {/*Logo*/}

      {/* Logo and Recruiter Button */}
      {/* Logo and Dashboard Buttons */}
      <div className="px-4 py-4 sm:px-6 sm:py-6 flex items-center justify-between gap-3">
        {/* Logo */}
        <div className="flex items-center">
          <div className="w-15 h-15 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1747b8]!text-[#ffffff] text-2xl font-bold flex items-center justify-center">
            W
          </div>

          <span className="text-2xl font-bold text-[#1554c7] ml-0.5">
            orkivo
          </span>
        </div>

        {/* Right Side Buttons */}
        {/* Right Side Buttons */}
        <div className="flex items-center justify-end gap-2">
          {!isLoggedIn && (
            <button
              onClick={() => navigate("/LandingPage")}
              className="shrink-0 rounded-lg bg-blue-600 px-3 py-2 sm:px-4 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
            >
              Login
            </button>
          )}

          {isLoggedIn && role === "recruiter" && (
            <button
              onClick={() => navigate("/recruiter-dashboard")}
              className="shrink-0 rounded-lg bg-blue-600 px-3 py-2 sm:px-4 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
            >
              Recruiter Dashboard
            </button>
          )}

          {isLoggedIn && role === "candidate" && (
            <button
              onClick={() => navigate("/candidate-dashboard")}
              className="shrink-0 rounded-lg bg-blue-600 px-3 py-2 sm:px-4 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
            >
              Candidate Dashboard
            </button>
          )}
        </div>
      </div>
      {/*Hero*/}
      <section className="px-10 pt-0.5">
        {/*small badge*/}
        <span className="inline-block rounded-full bg-blue-50 px-2 py-2 text-sm font-medium text-blue-600">
          Looking for a job?
        </span>
        {/*Main Heading*/}
        <h2 className="mt-5 text-4xl font-bold leading-tight text-slate-900">
          Explore More Than
          <br />
          <span className="text-blue-600">10000+</span>Jobs
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-500">
          Explore exciting opportunities from top companies, discover your
          perfect job and take the next step in your carrer
        </p>
        {/*search Box*/}
        <div className="max-auto mt-7 rounded-2xl border border-slate-200 bg-white p-2 shadow-md lg:max-w-4xl">
          <div className="flex flex-col gap-2 lg:flex-row">
            {/*Job Title*/}
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
              <Briefcase className="h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Job title"
                value={searchTitle}
                onChange={(e) => setSearchTitle(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            {/*Location*/}
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
              <MapPin className="h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Loction"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            {/*Search Button */}
            <button
              onClick={(e) => {
                handleSearch();
              }}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700"
            >
              <Search className="h-5 w-5" />
              Search
            </button>
          </div>
        </div>
        {/*Explore Jobs*/}
        <section className="mx-auto max-w-6xl px-6 py-12">
          <h2 className="text-4xl font-bold text-slate-900">Explore Jobs</h2>
          <p className="mt-1 text-1xl text-slate-600">Get your desired job</p>
        </section>
        {loading ? (
          <p className="mt-6 text-slate-500">Loading jobs...</p>
        ) : error ? (
          <p className="mt-6 text-red-600">{error}</p>
        ) : jobs.length === 0 ? (
          <div className="mt-6 flex justify-center items-center gap-4">
            <button
              disabled
              className="rounded-lg bg-blue-600 px-5 py-2 text-white font-medium opacity-40 cursor-pointer"
            >
              Previous
            </button>

            <button
              disabled
              className="rounded-lg bg-blue-600 px-5 py-2 text-white font-medium opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        ) : (
          <div className="mt-6   grid grid-cols-1 gap-3 md:grid-cols-3">
            {currentJobs.map((job) => (
              <div
                key={job._id}
                className="rounded-3xl bg-white p-4 sm:p-5 shadow-sm transition-all duration-300
              hover:shadow-md"
              >
                {/* Job Title and Company */}
                <div className="flex items-start gap-4">
                  {/* Company Logo */}
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-blue-50">
                    <Briefcase size={32} className="text-blue-600" />
                  </div>

                  {/* Job Details */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold leading-snug text-slate-900 sm:text-xl">
                      {job.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500 sm:text-base">
                      {job.company}
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="mt-5 flex items-center gap-2 text-slate-600">
                  <MapPin size={20} className="shrink-0" />
                  <span>{job.location}</span>
                </div>

                {/* Salary */}
                <div className="mt-3 flex items-center gap-2 text-slate-600">
                  <span className="text-xl font-medium">₹</span>
                  <span>
                    {job.salary ? `${job.salary} monthly` : "Not disclosed"}
                  </span>
                </div>

                {/* Job Type */}
                <div className="mt-3">
                  <span className="inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
                    {job.jobType}
                  </span>
                </div>

                {/* Apply Button */}
                <button
                  onClick={() =>
                    navigate(`/jobs/${job._id}`, {
                      state: { from: "/" },
                    })
                  }
                  className="mt-5 w-full rounded-full bg-blue-100 py-4 text-base font-semibold text-blue-800 transition hover:bg-blue-200 cursor-pointer"
                >
                  Apply
                </button>
              </div>
            ))}
            {totalPages > 1 && (
              <div className="col-span-full mt-8 flex justify-center items-center gap-4">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-white font-medium hover:bg-blue-700 cursor-pointer disabled:opacity-40 "
                >
                  Previous
                </button>

                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-white font-medium hover:bg-blue-700 cursor-pointer disabled:opacity-40 "
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
}
export default Home;
