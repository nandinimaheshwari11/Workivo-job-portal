import { useState, useEffect } from "react";
import { Building2, Save } from "lucide-react";
import toast from "react-hot-toast";
import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";

function CompanyProfile() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);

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

  // Fetch Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(
          "https://workivo-backend-myni.onrender.com/company/profile",
          {
            credentials: "include",
          },
        );

        const data = await res.json();

        if (data.company) {
          setFormData({
            ...data.company,
            specialties: (data.company.specialties || []).join(", "),
          });
        }
      } catch (error) {
        toast.error("Failed to load profile");
      }
    };

    fetchProfile();
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Save Profile
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(
        "https://workivo-backend-myni.onrender.com/company/profile",
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            ...formData,
            specialties: formData.specialties
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean),
          }),
        },
      );

      const data = await res.json();

      if (res.ok && data.success) {
        toast.success("Company Profile Saved!");
      } else {
        toast.error(data.message || "Save failed");
      }
    } catch (error) {
      toast.error("Server Error");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full border border-slate-200 rounded-lg p-3 outline-none focus:border-blue-500";

  const fields = [
    ["companyName", "Company Name"],
    ["tagline", "Tagline"],
    ["industry", "Industry"],
    ["logo", "Logo URL"],
    ["website", "Website"],
    ["email", "Company Email"],
    ["phone", "Phone"],
    ["location", "Location"],
    ["foundedYear", "Founded Year"],
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <RecruiterHeader setMenuOpen={setMenuOpen} />
      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="sm:ml-60 p-5 sm:p-8">
        <h1 className="text-2xl font-bold mb-2">Company Profile</h1>
        <p className="text-slate-500 mb-6">
          Manage your professional company information.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Header */}
          <div className="bg-white rounded-xl p-6 border">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-xl bg-blue-50 flex items-center justify-center overflow-hidden">
                {formData.logo ? (
                  <img
                    src={formData.logo}
                    alt="Company"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Building2 size={35} className="text-blue-600" />
                )}
              </div>

              <div>
                <h2 className="font-bold text-xl">
                  {formData.companyName || "Company Name"}
                </h2>
                <p className="text-slate-500 text-sm">
                  {formData.industry || "Industry"}
                </p>
              </div>
            </div>
          </div>

          {/* Company Details */}
          <div className="bg-white rounded-xl p-6 border">
            <h2 className="font-bold text-lg mb-5">Company Information</h2>

            <div className="grid md:grid-cols-2 gap-5">
              {fields.map(([name, label]) => (
                <div key={name}>
                  <label className="block text-sm font-semibold mb-2">
                    {label}
                  </label>
                  <input
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    required={name === "companyName"}
                    className={inputStyle}
                    placeholder={`Enter ${label}`}
                  />
                </div>
              ))}

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Company Size
                </label>
                <select
                  name="companySize"
                  value={formData.companySize}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="">Select Size</option>
                  <option>1-10 Employees</option>
                  <option>11-50 Employees</option>
                  <option>51-200 Employees</option>
                  <option>201-500 Employees</option>
                  <option>500+ Employees</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Company Type
                </label>
                <select
                  name="companyType"
                  value={formData.companyType}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="">Select Type</option>
                  <option>Startup</option>
                  <option>Private Company</option>
                  <option>Public Company</option>
                  <option>Government</option>
                  <option>Non-Profit</option>
                </select>
              </div>
            </div>
          </div>

          {/* About */}
          <div className="bg-white rounded-xl p-6 border">
            <h2 className="font-bold text-lg mb-4">About Company</h2>
            <textarea
              name="about"
              rows="5"
              value={formData.about}
              onChange={handleChange}
              className={inputStyle}
              placeholder="Write about your company..."
            />
          </div>

          {/* Specialties */}
          <div className="bg-white rounded-xl p-6 border">
            <h2 className="font-bold text-lg mb-4">Company Specialties</h2>
            <input
              name="specialties"
              value={formData.specialties}
              onChange={handleChange}
              className={inputStyle}
              placeholder="React, Node.js, Web Development"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700"
            >
              <Save size={18} />
              {loading ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default CompanyProfile;
