import { useEffect, useState } from "react";
import { apiFetch } from "../api";
import {
  Building2,
  Camera,
  Save,
  Mail,
  Phone,
  MapPin,
  Globe,
  Users,
  Calendar,
  BriefcaseBusiness,
  ImagePlus,
} from "lucide-react";
import toast from "react-hot-toast";
import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";

const BACKEND_URL = "https://workivo-backend-myni.onrender.com";

function CompanyProfile() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [photoLoading, setPhotoLoading] = useState(false);

  const [formData, setFormData] = useState({
    companyName: "",
    logo: "",
    tagline: "",
    industry: "",
    website: "",
    email: "",
    phone: "",
    location: "",
    companySize: "",
    foundedYear: "",
    companyType: "",
    about: "",
    specialties: "",
  });

  // Load company profile
  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const response = await apiFetch("/company/profile");
        const data = await response.json();

        if (response.ok && data.success) {
          setFormData((prev) => ({
            ...prev,
            ...data.company,
            specialties: Array.isArray(data.company?.specialties)
              ? data.company.specialties.join(", ")
              : data.company?.specialties || "",
          }));
        } else {
          toast.error(data.message || "Unable to load company profile");
        }
      } catch (error) {
        console.error("Fetch Company Error:", error);
        toast.error("Unable to connect to server");
      }
    };

    fetchCompany();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Company photo upload
  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image");
      e.target.value = "";
      return;
    }

    const uploadData = new FormData();
    uploadData.append("logo", file);

    setPhotoLoading(true);

    try {
      const response = await apiFetch("/company/logo", {
        method: "POST",
        body: uploadData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setFormData((prev) => ({
          ...prev,
          logo: data.logo,
        }));

        toast.success("Company photo uploaded successfully!");
      } else {
        toast.error(data.message || "Photo upload failed");
      }
    } catch (error) {
      console.error("Company Photo Error:", error);
      toast.error("Unable to upload company photo");
    } finally {
      setPhotoLoading(false);
      e.target.value = "";
    }
  };

  // Save company profile
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await apiFetch("/company/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          specialties: formData.specialties
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setFormData((prev) => ({
          ...prev,
          ...data.company,
          specialties: Array.isArray(data.company?.specialties)
            ? data.company.specialties.join(", ")
            : prev.specialties,
        }));

        toast.success("Company profile updated successfully!");
      } else {
        toast.error(data.message || "Profile update failed");
      }
    } catch (error) {
      console.error("Update Company Error:", error);
      toast.error("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  const photoUrl = formData.logo
    ? formData.logo.startsWith("http")
      ? formData.logo
      : `${BACKEND_URL}${formData.logo}`
    : "";

  const inputStyle =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100";

  const labelStyle = "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen bg-[#F6F8FC]">
      <RecruiterHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="pt-6 sm:ml-60 px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-6xl mx-auto">
          {/* Page Heading */}
          <div className="mb-7 text-center">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Company Profile
            </h1>

            <p className="text-sm text-slate-500 mt-2">
              Manage your company information and build your brand.
            </p>
          </div>

          {/* Company Overview */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-7">
            {/* Blue Banner */}
            <div className="h-32 sm:h-40 bg-gradient-to-r from-[#2563eb] to-[#1747b8] relative overflow-hidden">
              <div className="absolute right-10 top-4 w-28 h-28 rounded-full border border-white/20" />
              <div className="absolute right-28 top-12 w-20 h-20 rounded-full border border-white/20" />
            </div>

            <div className="px-5 sm:px-8 pb-7">
              <div className="flex flex-col sm:flex-row sm:items-end gap-5 -mt-16 relative">
                {/* Circular Company Photo */}
                <div className="relative w-32 h-32 shrink-0 mx-auto sm:mx-0">
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt="Company Profile"
                      className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg bg-white"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-blue-50 flex items-center justify-center">
                      <Building2 size={48} className="text-blue-600" />
                    </div>
                  )}

                  {/* Camera Button */}
                  <label className="absolute bottom-1 right-1 w-10 h-10 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1747b8] text-white flex items-center justify-center border-[3px] border-white shadow-md cursor-pointer hover:scale-105 transition">
                    {photoLoading ? (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Camera size={17} />
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleLogoUpload}
                      disabled={photoLoading}
                    />
                  </label>
                </div>

                {/* Company Details */}
                <div className="flex-1  text-center sm:text-left sm:pb-2 min-w-0">
                  <h2 className="text-2xl font-bold text-blue-800 break-words sm:mt-20 ">
                    {formData.companyName || "Your Company"}
                  </h2>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2 mt-3 text-sm text-slate-500">
                    {formData.industry && (
                      <span className="flex items-center gap-1">
                        <Building2 size={15} />
                        {formData.industry}
                      </span>
                    )}

                    {formData.location && (
                      <span className="flex items-center gap-1">
                        <MapPin size={15} />
                        {formData.location}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Company Information */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7">
              <div className="flex items-center gap-3 mb-7">
                <div className="p-3 rounded-xl bg-blue-100 text-blue-700">
                  <Building2 size={21} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Company Information
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Basic details about your organization
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelStyle}>Company Name</label>
                  <input
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Enter company name"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Tagline</label>
                  <input
                    name="tagline"
                    value={formData.tagline}
                    onChange={handleChange}
                    placeholder="Your company tagline"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Industry</label>
                  <input
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    placeholder="e.g. Information Technology"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Website</label>
                  <div className="relative">
                    <Globe
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600"
                    />
                    <input
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder="https://example.com"
                      className={`${inputStyle} pl-11`}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelStyle}>Email Address</label>
                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600"
                    />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Company email"
                      className={`${inputStyle} pl-11`}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelStyle}>Phone Number</label>
                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600"
                    />
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone number"
                      className={`${inputStyle} pl-11`}
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className={labelStyle}>Location</label>
                  <div className="relative">
                    <MapPin
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600"
                    />
                    <input
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City, State, Country"
                      className={`${inputStyle} pl-11`}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Company Details */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7">
              <div className="flex items-center gap-3 mb-7">
                <div className="p-3 rounded-xl bg-indigo-100 text-indigo-700">
                  <Users size={21} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Company Details
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    More information about your organization
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelStyle}>Company Size</label>
                  <select
                    name="companySize"
                    value={formData.companySize}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="">Select company size</option>
                    <option value="1-10">1-10 Employees</option>
                    <option value="11-50">11-50 Employees</option>
                    <option value="51-200">51-200 Employees</option>
                    <option value="201-500">201-500 Employees</option>
                    <option value="501-1000">501-1000 Employees</option>
                    <option value="1000+">1000+ Employees</option>
                  </select>
                </div>

                <div>
                  <label className={labelStyle}>Company Type</label>
                  <select
                    name="companyType"
                    value={formData.companyType}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="">Select company type</option>
                    <option value="Private">Private</option>
                    <option value="Public">Public</option>
                    <option value="Startup">Startup</option>
                    <option value="Government">Government</option>
                    <option value="Non-Profit">Non-Profit</option>
                  </select>
                </div>

                <div>
                  <label className={labelStyle}>Founded Year</label>
                  <div className="relative">
                    <Calendar
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600"
                    />
                    <input
                      type="number"
                      name="foundedYear"
                      value={formData.foundedYear}
                      onChange={handleChange}
                      placeholder="e.g. 2020"
                      className={`${inputStyle} pl-11`}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* About Company */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-blue-100 text-blue-700">
                  <BriefcaseBusiness size={21} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    About Company
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Introduce your organization
                  </p>
                </div>
              </div>

              <textarea
                name="about"
                value={formData.about}
                onChange={handleChange}
                rows="5"
                placeholder="Write about your company, mission, vision and culture..."
                className={`${inputStyle} resize-none`}
              />
            </section>

            {/* Specialties */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7">
              <h3 className="text-lg font-bold text-slate-900 mb-5">
                Specialties
              </h3>

              <input
                name="specialties"
                value={formData.specialties}
                onChange={handleChange}
                placeholder="React, Web Development, AI, Software..."
                className={inputStyle}
              />

              <p className="text-xs text-slate-400 mt-2">
                Separate specialties using commas.
              </p>
            </section>

            {/* Save Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#2563eb] to-[#1747b8] px-8 py-3.5 text-sm font-bold text-white shadow-lg hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save size={18} />
                {loading ? "Saving Profile..." : "Save Profile"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default CompanyProfile;
