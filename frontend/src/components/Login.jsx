import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { apiFetch } from "../api";
import toast from "react-hot-toast";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Common Login Function
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await apiFetch("/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Invalid email or password");
        return;
      }

      const role = data.user?.role || data.role;

      if (role === "candidate") {
        localStorage.setItem("role", "candidate");
        localStorage.setItem("username", data.user?.username || "");

        toast.success("Candidate login successful!");
        navigate("/candidate-dashboard");
      } else if (role === "recruiter") {
        localStorage.setItem("role", "recruiter");
        localStorage.setItem("username", data.user?.username || "");

        toast.success("Recruiter login successful!");
        navigate("/recruiter-dashboard");
      } else {
        toast.error("User role not found");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-5 bg-[#f7fbff]">
      <div className="w-full max-w-[370px] rounded-[26px] p-5 sm:p-6 bg-gradient-to-br from-[#dceeff] via-[#d7eaff] to-[#c5dcff] border border-blue-200 shadow-[0_8px_30px_rgba(37,99,235,0.13)]">
        {/* Logo */}
        <div className="flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1747b8] text-white text-xl font-bold flex items-center justify-center shadow-md">
            W
          </div>

          <span className="text-2xl font-bold text-[#1554c7] ml-1">orkivo</span>
        </div>

        {/* Heading */}
        <div className="mt-3 text-center">
          <h1 className="text-xl font-bold text-[#1747b8]">Welcome Back!</h1>

          <p className="mt-1 text-xs text-slate-600">
            Login to continue to your Workivo account
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="mt-5 space-y-3">
          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-[#173b70] mb-1">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full h-10 px-3 rounded-lg bg-white/80 border border-blue-200 outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-[#173b70] mb-1">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full h-10 px-3 pr-10 rounded-lg bg-white/80 border border-blue-200 outline-none focus:ring-2 focus:ring-blue-400 text-sm"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end text-xs">
            <button
              type="button"
              onClick={() => navigate("/forgot-password")}
              className="text-[#1747b8] font-medium hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer h-10 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1747b8] text-white text-sm font-semibold shadow-md hover:opacity-95 transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Register Links */}
        <div className="mt-4 text-center text-xs text-slate-600">
          Don't have an account?
          <div className="flex justify-center gap-3 mt-2">
            <Link
              to="/register-candidate"
              className="font-semibold text-[#1747b8] hover:underline"
            >
              Candidate Signup
            </Link>

            <span className="text-slate-400">|</span>

            <Link
              to="/register-recruiter"
              className="font-semibold text-[#1747b8] hover:underline"
            >
              Recruiter Signup
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
