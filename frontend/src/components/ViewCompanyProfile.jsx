import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Building2,
  MapPin,
  Globe,
  Mail,
  Phone,
  BriefcaseBusiness,
  Calendar,
  Users,
  ArrowLeft,
} from "lucide-react";
import toast from "react-hot-toast";

function ViewCompanyProfile() {
  const { recruiterId } = useParams();
  const navigate = useNavigate();

  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const response = await fetch(
          `https://workivo-backend-myni.onrender.com/company/${recruiterId}`,
        );

        const data = await response.json();

        if (response.ok && data.success) {
          setCompany(data.company);
        } else {
          toast.error(data.message || "Company not found");
        }
      } catch (error) {
        console.log("Company Profile Error:", error);
        toast.error("Unable to fetch company profile");
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
  }, [recruiterId]);

  if (loading) {
    return (
      <p className="p-8 text-center text-slate-600">
        Loading company profile...
      </p>
    );
  }

  if (!company) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-600">Company profile not found.</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
              W
            </div>
            <span className="ml-1 text-2xl font-bold text-blue-700">
              orkivo
            </span>
          </div>
        </div>

        {/* Company Profile Card */}
        <div className="overflow-hidden rounded-2xl border-t-4 border-blue-600 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-blue-50 to-white p-6 sm:p-8">
            <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-blue-100 bg-blue-100">
                {company.logo ? (
                  <img
                    src={company.logo}
                    alt="Company Logo"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Building2 size={45} className="text-blue-600" />
                )}
              </div>

              <div className="text-center sm:text-left">
                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                  {company.companyName}
                </h1>

                <p className="mt-2 font-medium text-blue-600">
                  {company.tagline || "Building opportunities together"}
                </p>

                <p className="mt-2 flex items-center justify-center gap-2 text-slate-500 sm:justify-start">
                  <BriefcaseBusiness size={17} />
                  {company.industry || "Industry not specified"}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {/* About */}
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                About Company
              </h2>

              <p className="mt-3 whitespace-pre-line leading-7 text-slate-600">
                {company.about || "No company description available."}
              </p>
            </div>

            {/* Company Information */}
            <div className="mt-8">
              <h2 className="mb-4 text-xl font-bold text-slate-900">
                Company Information
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "Location",
                    value: company.location,
                    icon: MapPin,
                  },
                  {
                    label: "Company Size",
                    value: company.companySize,
                    icon: Users,
                  },
                  {
                    label: "Founded Year",
                    value: company.foundedYear,
                    icon: Calendar,
                  },
                  {
                    label: "Company Type",
                    value: company.companyType,
                    icon: Building2,
                  },
                  {
                    label: "Email",
                    value: company.email,
                    icon: Mail,
                  },
                  {
                    label: "Phone",
                    value: company.phone,
                    icon: Phone,
                  },
                  {
                    label: "Website",
                    value: company.website,
                    icon: Globe,
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-xl bg-slate-50 p-4"
                    >
                      <p className="flex items-center gap-2 text-xs font-medium text-slate-500">
                        <Icon size={16} className="text-blue-600" />
                        {item.label}
                      </p>

                      <p className="mt-2 break-words text-sm font-semibold text-slate-800">
                        {item.value || "Not specified"}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Specialties */}
            {company.specialties?.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-4 text-xl font-bold text-slate-900">
                  Specialties
                </h2>

                <div className="flex flex-wrap gap-2">
                  {company.specialties.map((item, index) => (
                    <span
                      key={index}
                      className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewCompanyProfile;
