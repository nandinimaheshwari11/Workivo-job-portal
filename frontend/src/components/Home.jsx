import { Briefcase, MapPin, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api";
import Footer from "./Footer";

function Home() {
  // Store jobs from backend
  const [jobs, setJobs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6;

  const totalPages = Math.ceil(jobs.length / jobsPerPage);
  const startIndex = (currentPage - 1) * jobsPerPage;
  const currentJobs = jobs.slice(startIndex, startIndex + jobsPerPage);

  // Loading and search states
  const [loading, setLoading] = useState(true);
  const [searchTitle, setSearchTitle] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Login role
  const [role, setRole] = useState(localStorage.getItem("role"));

  useEffect(() => {
    const updateRole = () => {
      setRole(localStorage.getItem("role"));
    };

    window.addEventListener("storage", updateRole);

    return () => window.removeEventListener("storage", updateRole);
  }, []);

  const isLoggedIn = role === "recruiter" || role === "candidate";

  // Fetch jobs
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

  // Search jobs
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

  // Reset search
  const handleReset = async () => {
    setSearchTitle("");
    setSearchLocation("");
    setError("");
    setCurrentPage(1);
    setLoading(true);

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

  return (
    <div className="min-h-screen bg-[#f7f8ff]">
      {/* Navbar */}
      <nav className=" flex items-center justify-between px-5 sm:px-10 py-4 bg-white border-b border-blue-100 shadow-lg shadow-blue-900/10">
        {/* Logo */}
        <div className="flex items-center gap-1">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1747b8] text-white text-xl font-bold flex items-center justify-center shadow-md">
            W
          </div>

          <span className="text-2xl font-bold text-[#1554c7]">orkivo</span>
        </div>

        {/* Navbar Buttons */}
        <div className="flex items-center gap-3">
          {!isLoggedIn && (
            <button
              onClick={() => navigate("/Login")}
              className="rounded-lg cursor-pointer bg-gradient-to-r from-[#2563eb] to-[#1747b8] px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:opacity-90 transition"
            >
              Login
            </button>
          )}
          {!isLoggedIn && (
            <button
              onClick={() => navigate("/login-candidate")}
              className="rounded-lg cursor-pointer bg-gradient-to-r from-[#2563eb] to-[#1747b8] px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:opacity-90 transition"
            >
              Login Candidate
            </button>
          )}
          {!isLoggedIn && (
            <button
              onClick={() => navigate("/login-recruiter")}
              className="rounded-lg cursor-pointer bg-gradient-to-r from-[#2563eb] to-[#1747b8] px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:opacity-90 transition"
            >
              Login Recruiter
            </button>
          )}
          {isLoggedIn && role === "recruiter" && (
            <button
              onClick={() => navigate("/recruiter-dashboard")}
              className="rounded-lg cursor-pointer bg-gradient-to-r from-[#2563eb] to-[#1747b8] px-5 py-2.5 text-sm font-semibold text-white shadow-md"
            >
              Recruiter Dashboard
            </button>
          )}

          {isLoggedIn && role === "candidate" && (
            <button
              onClick={() => navigate("/candidate-dashboard")}
              className="rounded-lg cursor-pointer bg-gradient-to-r from-[#2563eb] to-[#1747b8] px-5 py-2.5 text-sm font-semibold text-white shadow-md"
            >
              Candidate Dashboard
            </button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-5 sm:px-10 pt-12 pb-10">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              Your Career Starts Here
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl font-bold leading-tight text-[#202052]">
              Find Your Next
              <br />
              Great <span className="text-blue-600">Opportunity</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-500">
              Discover jobs that match your skills, interests and goals. Your
              next career move is just a search away.
            </p>
          </div>

          {/* Search Box */}
          <div className="mt-9 rounded-2xl bg-gradient-to-r from-[#2563eb] to-[#1747b8] p-4 sm:p-5 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-3">
              {/* Job Title */}
              <div className="rounded-xl bg-white px-4 py-3">
                <label className="block text-xs font-semibold text-slate-600 mb-2">
                  Job Title
                </label>

                <div className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-slate-400" />

                  <input
                    type="text"
                    placeholder="e.g. Software Engineer"
                    value={searchTitle}
                    onChange={(e) => setSearchTitle(e.target.value)}
                    className="w-full text-sm text-slate-800 outline-none bg-transparent"
                  />
                </div>
              </div>

              {/* Location */}
              <div className="rounded-xl bg-white px-4 py-3">
                <label className="block text-xs font-semibold text-slate-600 mb-2">
                  Location
                </label>

                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-slate-400" />

                  <input
                    type="text"
                    placeholder="e.g. Jaipur, Rajasthan"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="w-full text-sm text-slate-800 outline-none bg-transparent"
                  />
                </div>
              </div>

              {/* Search Button */}
              <button
                onClick={handleSearch}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1747b8] px-8 py-4 font-semibold text-white hover:opacity-90 transition"
              >
                <Search size={20} />
                Search Jobs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Jobs */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-1 pb-2">
        {/* Trusted By Section */}
        <section className=" pt-1 pb-1 overflow-hidden">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div
              className="flex items-center gap-8 rounded-xl
                    border border-blue-200 bg-from-[#2563eb] to-[#1747b8]
                    px-6 py-5 shadow-md"
            >
              <h3 className="shrink-0 text-base font-bold text-black">
                Trusted by
              </h3>

              <div className="flex-1 overflow-hidden">
                <div className="trusted-track">
                  {[1, 2].map((group) => (
                    <div key={group} className="trusted-group">
                      {/* Microsoft */}
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="grid grid-cols-2 gap-[2px]">
                          <span className="w-3 h-3 bg-[#F25022]" />
                          <span className="w-3 h-3 bg-[#7FBA00]" />
                          <span className="w-3 h-3 bg-[#00A4EF]" />
                          <span className="w-3 h-3 bg-[#FFB900]" />
                        </div>
                        <span className="text-xl font-semibold text-gray-500">
                          Microsoft
                        </span>
                      </div>

                      {/* Accenture */}
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-xl font-extrabold text-gray-800">
                          accenture
                        </span>
                        <span className="text-2xl font-bold text-purple-600">
                          &gt;
                        </span>
                      </div>

                      {/* Adobe */}
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-3xl font-black text-[#EB1000]">
                          A
                        </span>
                        <span className="text-xl font-bold text-[#EB1000]">
                          Adobe
                        </span>
                      </div>

                      {/* Walmart */}
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-xl font-bold text-[#0071CE]">
                          Walmart
                        </span>
                        <span className="text-2xl text-[#FFC220]">✳</span>
                      </div>

                      {/* Samsung */}
                      <div className="shrink-0 rounded-full bg-[#1428A0] px-4 py-1">
                        <span className="text-sm font-black italic text-white">
                          SAMSUNG
                        </span>
                      </div>

                      {/* Amazon */}
                      <div className="flex flex-col items-center shrink-0">
                        <span className="text-2xl font-extrabold tracking-tight text-gray-900">
                          amazon
                        </span>
                        <span className="text-xl font-bold leading-[8px] text-[#FF9900]">
                          ⌣
                        </span>
                      </div>

                      {/* Google */}
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-2xl font-extrabold text-yellow-400">
                          G
                        </span>
                        <span className="text-xl font-semibold text-blue-600">
                          Google
                        </span>
                      </div>

                      {/* Oracle */}
                      <span className="text-xl font-bold text-[#F80000] shrink-0">
                        ORACLE
                      </span>

                      {/* IBM */}
                      <span className="text-2xl font-black text-[#1261FE] shrink-0">
                        IBM
                      </span>

                      {/* Netflix */}
                      <span className="text-xl font-black text-[#E50914] shrink-0">
                        NETFLIX
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8 pt-4">
          <div>
            <h2 className="mt-2 text-3xl font-bold text-[#202052]">
              Explore Jobs
            </h2>

            <p className="mt-2 text-slate-500">
              Find the right opportunity for your career.
            </p>
          </div>

          {(searchTitle || searchLocation) && (
            <button
              onClick={handleReset}
              className="text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              Clear Search
            </button>
          )}
        </div>

        {/* Loading */}
        {loading ? (
          <p className="mt-6 text-slate-500">Loading jobs...</p>
        ) : error ? (
          <p className="mt-6 text-red-600">{error}</p>
        ) : jobs.length === 0 ? (
          <p className="mt-6 text-center text-slate-500">
            No jobs available right now.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Job Cards */}
            {currentJobs.map((job) => (
              <div
                key={job._id}
                className="bg-white rounded-2xl border border-slate-200
             p-5 shadow-sm  hover:shadow-lg 
             flex flex-col gap-4"
              >
                {/* Job Title */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {/* Company Logo or Briefcase */}
                    <div className="w-12 h-12 shrink-0 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center overflow-hidden">
                      {job.companyLogo ? (
                        <img
                          src={job.companyLogo}
                          alt="Company Profile"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Briefcase className="w-6 h-6 text-blue-600" />
                      )}
                    </div>

                    {/* Job Title */}
                    <h3 className="text-lg font-bold text-[#202052] truncate">
                      {job.title}
                    </h3>
                  </div>
                </div>

                {/* Salary, Location and Job Type */}
                <div className="flex flex-wrap gap-2">
                  <span
                    className="flex items-center gap-1.5 bg-green-50
                     text-green-700 px-3 py-2 rounded-lg
                     text-xs font-semibold"
                  >
                    ₹ {job.salary}
                  </span>

                  <span
                    className="flex items-center gap-1.5 bg-blue-50
                     text-blue-700 px-3 py-2 rounded-lg
                     text-xs font-semibold"
                  >
                    <MapPin size={14} />
                    {job.location}
                  </span>

                  <span
                    className="flex items-center gap-1.5 bg-purple-50
                     text-purple-700 px-3 py-2 rounded-lg
                     text-xs font-semibold"
                  >
                    <Briefcase size={14} />
                    {job.jobType}
                  </span>
                </div>

                {/* Job Details */}
                <div className="bg-slate-50 rounded-xl p-3">
                  <h4 className="text-sm font-bold text-[#202052] mb-1">
                    Job Details
                  </h4>

                  <p className="text-sm text-slate-500 line-clamp-2">
                    {job.description}
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-3 mt-auto pt-2">
                  <button
                    onClick={() => navigate(`/jobs/${job._id}`)}
                    className="flex-1 cursor-pointer border border-blue-600 text-blue-600
                 rounded-lg py-2.5 text-sm font-semibold hover:shadow-md transition
                "
                  >
                    Explore
                  </button>

                  <button
                    onClick={() => navigate(`/jobs/${job._id}`)}
                    className="flex-1 border border-blue-600 text-blue-600   bg-gradient-to-r from-blue-600 to-blue-800
                 text-white cursor-pointer rounded-lg py-2.5 text-sm
                 font-semibold hover:shadow-md transition"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="col-span-full mt-10 flex justify-center items-center gap-3 sm:gap-5">
                {/* Previous */}
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="rounded-xl border border-[#2563eb] px-4 sm:px-5 py-3 text-sm font-semibold text-[#2563eb] hover:bg-blue-50 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  ← Previous
                </button>

                {/* Page Number */}
                <span className="rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1747b8] px-5 py-3 text-sm font-bold text-white shadow-md">
                  {currentPage} / {totalPages}
                </span>

                {/* Next */}
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1747b8] px-5 sm:px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
