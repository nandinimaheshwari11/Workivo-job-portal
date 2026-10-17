import {
  Home,
  LayoutDashboard,
  Plus,
  Briefcase,
  Users,
  Building2,
  LogOut,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

function RecruiterSidebar({ menuOpen, setMenuOpen }) {
  return (
    <>
      {/* Mobile Overlay */}
      {menuOpen && (
        <div
          className="sm:hidden fixed inset-0 bg-black/30 z-40"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 z-50 w-60 h-screen bg-white
          flex flex-col
          transition-transform duration-300
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}
          sm:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-6 ">
          <div className="px-4 py-4 flex items-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1747b8]!text-[#ffffff] text-2xl font-bold flex items-center justify-center">
              W
            </div>
            <span className="text-2xl font-bold text-[#1554c7] ml-0.5">
              orkivo
            </span>
          </div>

          {/* Mobile Close Button */}
          <button
            onClick={() => setMenuOpen(false)}
            className="ml-auto sm:hidden text-slate-600"
          >
            <X size={22} />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-4 space-y-2">
          <Link
            to="/recruiter-dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-800 hover:bg-blue-100"
          >
            <LayoutDashboard size={19} className="text-blue-600" />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/home"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-800 hover:bg-blue-100"
          >
            <Home size={19} className="text-blue-600" />
            <span>Home</span>
          </Link>

          <Link
            to="/post-job"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-800 hover:bg-blue-100"
          >
            <Plus size={19} className="text-blue-600" />
            <span>Post a Job</span>
          </Link>

          <Link
            to="/my-jobs"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-800 hover:bg-blue-100"
          >
            <Briefcase size={19} className="text-blue-600" />
            <span>My Jobs</span>
          </Link>

          <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-800 hover:bg-blue-100">
            <Users size={19} className="text-blue-600" />
            <span>Applicants</span>
          </a>

          <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-800 hover:bg-blue-100">
            <Building2 size={19} className="text-blue-600" />
            <span>Company Profile</span>
          </a>
        </nav>

        {/* Logout */}
        <div className="p-4 ">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-50">
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default RecruiterSidebar;
