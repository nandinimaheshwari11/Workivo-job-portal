import {
  Building2,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  Camera,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "../api";

function RegisterR() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    avatar: null,
  });

  const handleSumbit = async (e) => {
    e.preventDefault();

    try {
      const response = await apiFetch("/registerRecruiter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Recruiter Account created successfully!");
        navigate("/login-recruiter", {
          state: {
            successMessage: "SignUp Successfully",
          },
        });
      } else {
        toast.error(data.message || "Signup failed!");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.log("Signup error:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-5 bg-[#f7fbff]">
      {/* Register Card */}
      <div className="w-full max-w-[370px] rounded-[26px] p-5 sm:p-6 bg-gradient-to-br from-[#dceeff] via-[#d7eaff] to-[#c5dcff] border border-blue-200 shadow-[0_8px_30px_rgba(37,99,235,0.13)]">
        {/* Logo */}
        <div className="flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1747b8] text-white text-xl font-bold flex items-center justify-center shadow-md">
            W
          </div>

          <span className="text-2xl font-bold text-[#1554c7] ml-0.5">
            orkivo
          </span>
        </div>

        {/* Heading */}
        <div className="mt-3 text-center">
          <h1 className="text-xl font-bold text-[#1747b8]">
            Recruiter Account
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            Join Workivo and hire top talent
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSumbit} className="mt-4 space-y-2.5">
          {/* Company Name */}
          <div>
            <label className="text-xs font-semibold text-[#173b70]">
              Company Name
            </label>

            <div className="mt-1 flex h-10 items-center rounded-lg border border-blue-200 bg-white/80 px-3 focus-within:border-blue-500">
              <Building2 className="h-4 w-4 shrink-0 text-blue-600" />

              <input
                type="text"
                required
                value={formData.username}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    username: e.target.value,
                  })
                }
                placeholder="Enter company name"
                className="ml-3 w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-xs font-semibold text-[#173b70]">
              Email Address
            </label>

            <div className="mt-1 flex h-10 items-center rounded-lg border border-blue-200 bg-white/80 px-3 focus-within:border-blue-500">
              <Mail className="h-4 w-4 shrink-0 text-blue-600" />

              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                placeholder="Enter company email"
                className="ml-3 w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Profile Picture */}
          <div>
            <label className="text-xs font-semibold text-[#173b70]">
              Company Profile Picture
            </label>

            <div className="mt-1 flex h-10 items-center rounded-lg border border-blue-200 bg-white/80 px-2">
              <Camera className="h-4 w-4 shrink-0 text-blue-600" />

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    avatar: e.target.files[0] || null,
                  })
                }
                className="ml-2 w-full min-w-0 text-xs text-slate-600 file:mr-2 file:rounded-md file:border-0 file:bg-blue-600 file:px-2 file:py-1 file:text-xs file:font-semibold file:text-white hover:file:bg-blue-700"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-xs font-semibold text-[#173b70]">
              Password
            </label>

            <div className="mt-1 flex h-10 items-center rounded-lg border border-blue-200 bg-white/80 px-3 focus-within:border-blue-500">
              <LockKeyhole className="h-4 w-4 shrink-0 text-blue-600" />

              <input
                type={showPassword ? "text" : "password"}
                required
                value={formData.password}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    password: e.target.value,
                  })
                }
                placeholder="Create a password"
                className="ml-3 w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-blue-600 hover:text-blue-800"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            className="mt-2 flex h-10 w-full cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1747b8] text-sm font-bold text-white shadow-md transition hover:shadow-lg hover:brightness-110"
          >
            Create Account
          </button>

          {/* Login */}
          <p className="pt-1 text-center text-xs text-slate-600">
            Already have an account?
            <Link
              to="/login-recruiter"
              className="ml-1.5 font-bold text-blue-700 hover:text-blue-900 hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default RegisterR;
