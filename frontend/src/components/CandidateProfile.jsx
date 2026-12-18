import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  Upload,
  Save,
  FileText,
  Camera,
} from "lucide-react";

import CandidateHeader from "./CandidateHeader";
import CandidateSidebar from "./CandidateSidebar";

function CandidateProfile() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [photo, setPhoto] = useState("");
  const [resume, setResume] = useState("");

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    skills: "",
    about: "",
  });

  // Load saved profile
  useEffect(() => {
    const data = localStorage.getItem("candidateProfile");

    if (data) {
      const parsed = JSON.parse(data);
      setProfile(parsed);
      setPhoto(parsed.photo || "");
      setResume(parsed.resume || "");
    }
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  // Handle photo upload
  const handlePhoto = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setPhoto(reader.result);
        setSaved(false);
      };

      reader.readAsDataURL(file);
    }
  };

  // Handle resume upload
  const handleResume = (e) => {
    const file = e.target.files[0];

    if (file) {
      setResume(file.name);
      setSaved(false);
    }
  };

  // Save profile
  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "candidateProfile",
      JSON.stringify({
        ...profile,
        photo,
        resume,
      }),
    );

    setSaved(true);
  };

  const initials = profile.fullName
    ? profile.fullName.slice(0, 1).toUpperCase()
    : "C";

  return (
    <div className="min-h-screen bg-slate-50">
      <CandidateHeader setMenuOpen={setMenuOpen} />

      <CandidateSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="p-4 sm:ml-60 sm:p-6">
        {/* Heading */}
        <div className="mb-7">
          <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your personal information and professional details.
          </p>
        </div>

        {/* Profile Card */}
        <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {/* Profile Photo */}
          <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row">
            <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-3xl font-bold text-blue-600">
              {photo ? (
                <img
                  src={photo}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                initials
              )}
            </div>

            <div>
              <h2 className="text-lg font-semibold text-slate-800">
                Profile Photo
              </h2>

              <label className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                <Camera size={17} />
                Upload Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhoto}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Full Name
              </label>

              <div className="relative">
                <UserRound
                  size={19}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  type="text"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Email and Phone */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-3 top-3.5 text-slate-400"
                  />

                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                    className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-3 outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={19}
                    className="absolute left-3 top-3.5 text-slate-400"
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-3 outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Location
              </label>

              <div className="relative">
                <MapPin
                  size={19}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  type="text"
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  placeholder="City, State"
                  className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Skills */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Skills
              </label>

              <input
                type="text"
                name="skills"
                value={profile.skills}
                onChange={handleChange}
                placeholder="React, JavaScript, HTML, CSS"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* About Me */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                About Me
              </label>

              <textarea
                name="about"
                value={profile.about}
                onChange={handleChange}
                rows="4"
                placeholder="Write something about yourself..."
                className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Resume */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Resume
              </label>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-blue-300 bg-blue-50 p-4 hover:bg-blue-100">
                <FileText size={25} className="text-blue-600" />

                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    {resume || "Upload your resume"}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    PDF, DOC or DOCX
                  </p>
                </div>

                <Upload size={19} className="text-blue-600" />

                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResume}
                  className="hidden"
                />
              </label>
            </div>

            {/* Save Button */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                <Save size={18} />
                Save Profile
              </button>

              {saved && (
                <p className="text-sm font-medium text-green-600">
                  Profile saved successfully!
                </p>
              )}
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default CandidateProfile;
