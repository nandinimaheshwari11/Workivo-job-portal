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

function CandidateProfile() {
  const [menuOpen, setMenuOpen] = useState(false);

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

  const [loading, setLoading] = useState(false);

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
      }
    };

    fetchProfile();
  }, []);

  // Handle input changes
  const handleChange = async (e) => {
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

  // Handle profile photo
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
      console.log("Photo Upload Error:", error);
      toast.error("Unable to upload photo!");
    }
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
      console.log("Resume Upload Error:", error);
      toast.error("Unable to upload resume!");
    }
  };
  // Calculate profile completion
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
    (field) => field && field.trim() !== "",
  ).length;

  const progress = Math.round((completedFields / requiredFields.length) * 100);

  // Save profile
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      localStorage.setItem("candidateProfile", JSON.stringify(profile));

      toast.success("Profile saved successfully!");
    } catch (error) {
      console.error("Profile save error:", error);
      toast.error("Unable to save profile!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <CandidateHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <CandidateSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="pt-20 sm:ml-60 px-4 sm:px-6 lg:px-8 pb-10">
        <div className="max-w-6xl mx-auto">
          {/* Page Heading */}
          <div className="mb-7">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
              My Profile
            </h1>

            <p className="text-slate-500 mt-2">
              Build your professional identity and attract recruiters.
            </p>
          </div>

          {/* Profile Overview */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
            <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
              {/* Profile Photo */}
              <div className="relative">
                <div className="w-28 h-28 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden border-4 border-white shadow">
                  {profile.photo ? (
                    <img
                      src={
                        profile.photo
                          ? `https://workivo-backend-myni.onrender.com${profile.photo}`
                          : "https://ui-avatars.com/api/?name=Candidate"
                      }
                      alt="Profile"
                      className="w-28 h-28 rounded-full object-cover"
                    />
                  ) : (
                    <UserRound size={55} className="text-blue-600" />
                  )}
                </div>

                <label className="absolute bottom-1 right-1 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700">
                  <Camera size={16} />

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhoto}
                  />
                </label>
              </div>

              {/* Profile Details */}
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-2xl font-bold text-slate-800">
                  {profile.fullName || "Your Name"}
                </h2>

                <p className="text-slate-500 mt-1">
                  {profile.headline || "Add your professional headline"}
                </p>

                <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={16} />
                    {profile.location || "Your Location"}
                  </span>

                  <span className="flex items-center gap-1">
                    <Mail size={16} />
                    {profile.email || "Your Email"}
                  </span>
                </div>

                <label className="inline-flex items-center gap-2 mt-4 text-sm text-blue-600 font-medium cursor-pointer hover:underline">
                  <Camera size={16} />
                  Change profile photo
                </label>
              </div>
            </div>

            {/* Progress */}
            <div className="mt-7 border-t border-slate-100 pt-5">
              <div className="flex justify-between items-center mb-2">
                <p className="font-semibold text-slate-700">
                  Profile completion
                </p>

                <span className="font-bold text-blue-600">{progress}%</span>
              </div>

              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="text-xs text-slate-500 mt-2">
                Complete your profile to improve your visibility to recruiters.
              </p>
            </div>
          </div>

          {/* Profile Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <UserRound size={21} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    Personal Information
                  </h3>
                  <p className="text-sm text-slate-500">
                    Your basic contact details
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2 text-slate-700">
                    Full Name
                  </label>
                  <input
                    name="fullName"
                    value={profile.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-slate-700">
                    Professional Headline
                  </label>
                  <input
                    name="headline"
                    value={profile.headline}
                    onChange={handleChange}
                    placeholder="e.g. Frontend Developer"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-slate-700">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2 text-slate-700">
                    Location
                  </label>
                  <input
                    name="location"
                    value={profile.location}
                    onChange={handleChange}
                    placeholder="City, State, Country"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </section>

            {/* About Section */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                  <BriefcaseBusiness size={21} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800">About Me</h3>
                  <p className="text-sm text-slate-500">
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
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </section>

            {/* Skills */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                  <Code size={21} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800">Skills</h3>
                  <p className="text-sm text-slate-500">
                    Add your technical and professional skills
                  </p>
                </div>
              </div>

              <textarea
                name="skills"
                value={profile.skills}
                onChange={handleChange}
                rows="3"
                placeholder="React, JavaScript, Node.js, MongoDB, HTML, CSS..."
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />

              <p className="text-xs text-slate-400 mt-2">
                Separate skills using commas.
              </p>
            </section>

            {/* Education and Experience */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                  <GraduationCap size={21} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    Education & Experience
                  </h3>
                  <p className="text-sm text-slate-500">
                    Share your academic and work background
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2 text-slate-700">
                    Education
                  </label>

                  <textarea
                    name="education"
                    value={profile.education}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Degree, College / University, Passing Year"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-slate-700">
                    Experience
                  </label>

                  <textarea
                    name="experience"
                    value={profile.experience}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Fresher or describe your work experience, internships and projects..."
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>
              </div>
            </section>

            {/* Resume */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                  <FileText size={21} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800">Resume</h3>
                  <p className="text-sm text-slate-500">
                    Upload your latest resume
                  </p>
                </div>
              </div>

              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl p-8 cursor-pointer hover:border-blue-500 hover:bg-blue-50/40 transition">
                <Upload size={30} className="text-blue-600 mb-3" />

                <p className="font-semibold text-slate-700">
                  Click to upload your resume
                </p>

                <p className="text-xs text-slate-400 mt-2">PDF, DOC or DOCX</p>

                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={handleResume}
                />
              </label>

              {profile.resume && (
                <a
                  href={`https://workivo-backend-myni.onrender.com${profile.resume}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  <FileText size={18} />
                  View Uploaded Resume
                </a>
              )}
            </section>

            {/* Save Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl shadow-sm transition disabled:opacity-50"
              >
                <Save size={18} />
                {loading ? "Saving..." : "Save Profile"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default CandidateProfile;
