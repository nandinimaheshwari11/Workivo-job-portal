import { useEffect, useState } from "react";
import { Building2, Globe, MapPin, Save, Upload } from "lucide-react";
import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";

function CompanyProfile() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [logo, setLogo] = useState("");

  const [company, setCompany] = useState({
    companyName: "",
    industry: "",
    website: "",
    location: "",
    description: "",
  });

  // Load saved company details
  useEffect(() => {
    const data = localStorage.getItem("companyProfile");

    if (data) {
      const parsed = JSON.parse(data);
      setCompany(parsed);
      setLogo(parsed.logo || "");
    }
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setCompany((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  // Handle logo upload
  const handleLogo = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setLogo(reader.result);
        setSaved(false);
      };

      reader.readAsDataURL(file);
    }
  };

  // Save profile
  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "companyProfile",
      JSON.stringify({ ...company, logo }),
    );

    setSaved(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <RecruiterHeader setMenuOpen={setMenuOpen} />

      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="p-4 sm:ml-60 sm:p-6">
        {/* Heading */}
        <div className="mb-7">
          <h1 className="text-3xl font-bold text-slate-900">Company Profile</h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage your company information.
          </p>
        </div>

        <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {/* Company Logo */}
          <div className="mb-7 flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl bg-blue-50 text-2xl font-bold text-blue-600">
              {logo ? (
                <img
                  src={logo}
                  alt="Company Logo"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Building2 size={32} />
              )}
            </div>

            <div>
              <h2 className="font-semibold text-slate-800">Company Logo</h2>

              <label className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                <Upload size={16} />
                Upload Logo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogo}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Company Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Company Name
              </label>
              <input
                type="text"
                name="companyName"
                value={company.companyName}
                onChange={handleChange}
                placeholder="Enter company name"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Industry */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Industry
              </label>
              <select
                name="industry"
                value={company.industry}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="">Select Industry</option>
                <option value="Information Technology">
                  Information Technology
                </option>
                <option value="Software Development">
                  Software Development
                </option>
                <option value="Education">Education</option>
                <option value="Finance">Finance</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Marketing">Marketing</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Website */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Company Website
              </label>
              <div className="relative">
                <Globe
                  className="absolute left-3 top-3.5 text-slate-400"
                  size={19}
                />
                <input
                  type="url"
                  name="website"
                  value={company.website}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Company Location
              </label>
              <div className="relative">
                <MapPin
                  className="absolute left-3 top-3.5 text-slate-400"
                  size={19}
                />
                <input
                  type="text"
                  name="location"
                  value={company.location}
                  onChange={handleChange}
                  placeholder="City, State, Country"
                  className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* About Company */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                About Company
              </label>
              <textarea
                name="description"
                value={company.description}
                onChange={handleChange}
                rows="4"
                placeholder="Write a short description about your company..."
                className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Save Button */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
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

export default CompanyProfile;
