import { Mail, Lock, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
function LoginR() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const handleSumbit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        "https://workivo-backend-myni.onrender.com/loginRecruiter",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(formData),
        },
      );
      const data = await response.json();
      if (data.success) {
        localStorage.setItem("role", "recruiter");
        localStorage.setItem("username", data.user.username);

        toast.success("Login Successfully! Welcome to Workivo.");

        navigate("/recruiter-dashboard", {
          state: {
            successMessage: "Login Successfully",
          },
        });
      } else {
        toast.error(data.message || "Invalid email or password");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.log(error.message);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7fbff] px-4 py-4">
      <div className="mt-12 text-center">
        <h2 className="text-4xl font-bold text-blue-700 sm:text-5xl">
          Welcome to Workivo
        </h2>
        <h3 className="mt-2 text-2xl font-bold text-blue-500 sm:text-3xl">
          Recruiter Login
        </h3>
      </div>
      {/*form*/}
      <form onSubmit={handleSumbit} className="mx-auto mt-6 sm:max-w-xl">
        {/*email*/}
        <div>
          <label className="text-lg font-bold text-blue-950">
            email<span className="text-blue-600"></span>*
          </label>
          <div className="mt-2 flex h-12 items-center rounded-lg border border-blue-200 bg-white px-5 ">
            <Mail className="h-5 w-6  text-slate-400" />
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
              placeholder="Email Id"
              className="ml-5 w-full bg-tranparent text-lg text-slate-700 outline-none placeholder.text-slate-400"
            />
          </div>
        </div>
        {/*password*/}
        <div className="mt-4">
          <label className="text-lg font-bold text-blue-950">
            password<span className="text-blue-600"></span>*
          </label>
          <div className="mt-2 flex h-12 items-center rounded-lg border border-blue-200 bg-white px-5 ">
            <Lock className="h-5 w-6  text-slate-400" />
            <input
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value,
                })
              }
              placeholder="password"
              className="ml-5 w-full bg-tranparent text-lg text-slate-700 outline-none placeholder.text-slate-400"
            />
          </div>
          <div className="mt-3 flex justify-end">
            <Link
              to="/forgot-password"
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
        </div>
        {/*Login*/}
        <button
          type="submit"
          className="mt-10 flesx h-10 w-full cursor-pointer items-center justify-center gap-4 rounded-lg bg-blue-600 text-xl font-bold text-white reansition hover:bg-blue-700"
        >
          Login
        </button>
        {/*Login*/}
        <p className="mt-8 text-center text-lg text-slate-400">
          Don't have an Account ?
          <Link
            to="/register-recruiter"
            type="button"
            className="ml-2 font-bold text-blue-600 hover:underline"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
export default LoginR;
