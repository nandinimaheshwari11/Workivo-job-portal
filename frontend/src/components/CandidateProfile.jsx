import { useEffect, useState } from "react";
import { apiFetch } from "../api";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  Camera,
  Upload,
  Save,
  FileText,
  GraduationCap,
  BriefcaseBusiness,
  Code,
  CheckCircle2,
} from "lucide-react";

import toast from "react-hot-toast";
import CandidateHeader from "./CandidateHeader";
import CandidateSidebar from "./CandidateSidebar";

const BACKEND_URL = "https://workivo-backend-myni.onrender.com";

function CandidateProfile() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);

  const [profile, setProfile] = useState({
    fullName: "",
    headline: "",
    email: "",
    phone: "",
    location: "",
    about: "",
    skills: "",
    education: "",
    experience: "",
    photo: "",
    resume: "",
  });

  // Load saved profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await apiFetch("/profile");
        const data = await response.json();

        if (response.ok && data.success) {
          setProfile((prev) => ({
            ...prev,
            ...data.profile,
          }));
        } else {
          toast.error(data.message || "Unable to load profile");
        }
      } catch (error) {
        console.error("Fetch Profile Error:", error);
        toast.error("Unable to connect to server");
      } finally {
        setProfileLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save profile to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await apiFetch("/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profile),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setProfile((prev) => ({
          ...prev,
          ...data.profile,
        }));

        toast.success("Profile updated successfully!");
      } else {
        toast.error(data.message || "Profile update failed!");
      }
    } catch (error) {
      console.error("Profile Update Error:", error);
      toast.error("Unable to connect to server!");
    } finally {
      setLoading(false);
    }
  };

  // Handle profile photo upload
  const handlePhoto = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("photo", file);

    try {
      const response = await apiFetch("/profile/photo", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setProfile((prev) => ({
          ...prev,
          photo: data.photo,
        }));

        toast.success("Profile photo uploaded!");
      } else {
        toast.error(data.message || "Photo upload failed!");
      }
    } catch (error) {
      console.error("Photo Upload Error:", error);
      toast.error("Unable to upload photo!");
    }

    e.target.value = "";
  };

  // Handle resume upload
  const handleResume = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const response = await apiFetch("/profile/resume", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setProfile((prev) => ({
          ...prev,
          resume: data.resume,
        }));

        toast.success("Resume uploaded successfully!");
      } else {
        toast.error(data.message || "Resume upload failed!");
      }
    } catch (error) {
      console.error("Resume Upload Error:", error);
      toast.error("Unable to upload resume!");
    }

    e.target.value = "";
  };

  // Profile Completion
  const requiredFields = [
    profile.fullName,
    profile.headline,
    profile.email,
    profile.phone,
    profile.location,
    profile.about,
    profile.skills,
    profile.education,
    profile.experience,
    profile.resume,
  ];

  const completedFields = requiredFields.filter(
    (field) => field && String(field).trim() !== "",
  ).length;

  const progress = Math.round((completedFields / requiredFields.length) * 100);

  const inputStyle =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100";

  const labelStyle = "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen bg-[#F6F7FC]">
      <CandidateHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <CandidateSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="pt-6 sm:ml-60 px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-6xl mx-auto">
          {/* Page Heading */}
          <div className="mb-2 text-center">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              My Profile
            </h1>

            <p className="text-sm text-slate-500 mt-2">
              Manage your professional identity and make a great impression on
              recruiters.
            </p>
          </div>

          {profileLoading ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
              <div className="w-9 h-9 border-4 border-violet-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm text-slate-500">Loading your profile...</p>
            </div>
          ) : (
            <>
              {/* Profile Overview */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-7">
                {/* Top Gradient */}
                <div className="h-28 sm:h-36 bg-gradient-to-br from-[#2563eb] to-[#1747b8] relative">
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute right-10 top-4 w-28 h-28 rounded-full border border-white" />
                    <div className="absolute right-24 top-12 w-20 h-20 rounded-full border border-white" />
                  </div>
                </div>

                <div className="px-5 sm:px-8 pb-7">
                  {/* Photo and Details */}
                  <div className="flex flex-col sm:flex-row gap-5 sm:items-end -mt-14 sm:-mt-16">
                    {/* Profile Photo */}
                    <div className="relative w-fit mx-auto sm:mx-0">
                      {profile.photo ? (
                        <img
                          src={
                            profile.photo
                              ? `${BACKEND_URL}${profile.photo}`
                              : "/default-profile.png"
                          }
                          alt="Profile"
                          className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                        />
                      ) : (
                        <UserRound size={55} className="text-violet-600" />
                      )}

                      <label className="absolute -bottom-2 -right-2 bg-gradient-to-br from-[#2563eb] to-[#1747b8] hover:bg-violet-800 text-white p-2.5 rounded-xl shadow cursor-pointer transition">
                        <Camera size={17} />
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handlePhoto}
                        />
                      </label>
                    </div>

                    {/* Profile Information */}
                    <div className="flex-1 text-center sm:text-left sm:pb-1">
                      <h2 className="text-2xl font-bold text-slate-900">
                        {profile.fullName || "Your Name"}
                      </h2>

                      <p className="text-violet-700 font-medium mt-1">
                        {profile.headline || "Add your professional headline"}
                      </p>

                      <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2 mt-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <MapPin size={15} className="text-blue-900" />
                          {profile.location || "Your Location"}
                        </span>

                        <span className="flex items-center gap-1.5">
                          <Mail size={15} className="text-blue-900" />
                          {profile.email || "Your Email"}
                        </span>
                      </div>

                      <label className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-blue-700 cursor-pointer hover:text-violet-900">
                        <Camera size={15} />
                        Change profile photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handlePhoto}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Profile Completion */}
                  <div className="mt-8 border-t border-slate-100 pt-6">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-slate-800">
                          Profile Strength
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Complete your profile to attract recruiters.
                        </p>
                      </div>

                      <span className="text-2xl font-bold text-blue-700">
                        {progress}%
                      </span>
                    </div>

                    <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-600 transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <p className="text-xs text-slate-400 mt-2">
                      {completedFields} of {requiredFields.length} profile
                      sections completed
                    </p>
                  </div>
                </div>
              </div>

              {/* Profile Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7">
                  <div className="flex items-center gap-3 mb-7">
                    <div className="p-3 rounded-xl bg-violet-100 text-violet-700">
                      <UserRound size={21} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Personal Information
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Your basic contact details
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className={labelStyle}>Full Name</label>
                      <input
                        name="fullName"
                        value={profile.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={inputStyle}
                      />
                    </div>

                    <div>
                      <label className={labelStyle}>
                        Professional Headline
                      </label>
                      <input
                        name="headline"
                        value={profile.headline}
                        onChange={handleChange}
                        placeholder="e.g. Full Stack Developer"
                        className={inputStyle}
                      />
                    </div>

                    <div>
                      <label className={labelStyle}>Email Address</label>
                      <div className="relative">
                        <Mail
                          size={17}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-700"
                        />
                        <input
                          type="email"
                          name="email"
                          value={profile.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          className={`${inputStyle} pl-11`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelStyle}>Phone Number</label>
                      <div className="relative">
                        <Phone
                          size={17}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500"
                        />
                        <input
                          type="tel"
                          name="phone"
                          value={profile.phone}
                          onChange={handleChange}
                          placeholder="Enter phone number"
                          className={`${inputStyle} pl-11`}
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className={labelStyle}>Location</label>
                      <div className="relative">
                        <MapPin
                          size={17}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-700"
                        />
                        <input
                          name="location"
                          value={profile.location}
                          onChange={handleChange}
                          placeholder="City, State, Country"
                          className={`${inputStyle} pl-11`}
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* About Me */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-blue-100 text-blue-700">
                      <BriefcaseBusiness size={21} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        About Me
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Introduce yourself professionally
                      </p>
                    </div>
                  </div>

                  <textarea
                    name="about"
                    value={profile.about}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Write about your background, interests, experience and career goals..."
                    className={`${inputStyle} resize-none`}
                  />
                </section>

                {/* Skills */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-purple-100 text-purple-700">
                      <Code size={21} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Skills & Expertise
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Highlight your technical and professional skills
                      </p>
                    </div>
                  </div>

                  <textarea
                    name="skills"
                    value={profile.skills}
                    onChange={handleChange}
                    rows="3"
                    placeholder="React, JavaScript, Node.js, MongoDB, HTML, CSS..."
                    className={`${inputStyle} resize-none`}
                  />

                  <p className="text-xs text-slate-400 mt-2">
                    Separate your skills using commas.
                  </p>
                </section>

                {/* Education and Experience */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-orange-100 text-orange-700">
                      <GraduationCap size={21} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Education & Experience
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Your academic and professional background
                      </p>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label className={labelStyle}>Education</label>
                      <textarea
                        name="education"
                        value={profile.education}
                        onChange={handleChange}
                        rows="3"
                        placeholder="Degree, College / University, Passing Year"
                        className={`${inputStyle} resize-none`}
                      />
                    </div>

                    <div>
                      <label className={labelStyle}>Experience</label>
                      <textarea
                        name="experience"
                        value={profile.experience}
                        onChange={handleChange}
                        rows="3"
                        placeholder="Fresher or describe your work experience, internships and projects..."
                        className={`${inputStyle} resize-none`}
                      />
                    </div>
                  </div>
                </section>

                {/* Resume */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-rose-100 text-rose-700">
                      <FileText size={21} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Resume
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Upload your latest resume for recruiters
                      </p>
                    </div>
                  </div>

                  <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50/50 p-8 text-center cursor-pointer hover:border-violet-500 hover:bg-violet-50 transition">
                    <div className="p-4 rounded-full bg-violet-100 text-violet-700 mb-3">
                      <Upload size={25} />
                    </div>

                    <p className="font-bold text-slate-800">
                      Click to upload your resume
                    </p>

                    <p className="text-xs text-slate-500 mt-2">
                      PDF, DOC or DOCX files
                    </p>

                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={handleResume}
                    />
                  </label>

                  {profile.resume && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-100 text-green-700">
                          <FileText size={20} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            Resume Uploaded
                          </p>
                          <p className="text-xs text-green-700 flex items-center gap-1 mt-1">
                            <CheckCircle2 size={13} />
                            Successfully uploaded
                          </p>
                        </div>
                      </div>

                      <a
                        href={`${BACKEND_URL}${profile.resume}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-violet-700 hover:text-violet-900"
                      >
                        View Resume
                      </a>
                    </div>
                  )}
                </section>

                {/* Save Profile */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#2563eb] to-[#1747b8] to-indigo-700 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-200 hover:from-violet-800 hover:to-indigo-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Save size={18} />
                    {loading ? "Saving Profile..." : "Save Profile"}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default CandidateProfile;
