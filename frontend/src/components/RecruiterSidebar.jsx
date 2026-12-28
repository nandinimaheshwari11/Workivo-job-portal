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

import { NavLink, useNavigate } from "react-router-dom";
import { apiFetch } from "../api";
import toast from "react-hot-toast";

function RecruiterSidebar({ menuOpen, setMenuOpen }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await apiFetch("/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      localStorage.removeItem("role");
      localStorage.removeItem("username");

      toast.success("Logged out successfully!");
      navigate("/");
    } catch (error) {
      toast.error("Logout failed. Please try again.");
      console.log(error.message);
    }
  };

  const menuItems = [
    {
      name: "Dashboard",
      path: "/recruiter-dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
    {
      name: "Post a Job",
      path: "/post-job",
      icon: Plus,
    },
    {
      name: "My Jobs",
      path: "/my-jobs",
      icon: Briefcase,
    },
    {
      name: "Applications",
      path: "/recruiter/applications",
      icon: Users,
    },
    {
      name: "Company Profile",
      path: "/company-profile",
      icon: Building2,
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {menuOpen && (
        <div
          className="sm:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`border-r border-white/20 shadow-lg
          fixed inset-y-0 left-0 z-50 w-60 h-[100dvh]
          flex flex-col overflow-hidden
          bg-[#171A45]
          shadow-xl shadow-slate-900/10
          transition-transform duration-300
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}
          sm:translate-x-0 
        `}
      >
        {/* Logo */}
        <div className="h-20 shrink-0 flex items-center px-5 border-b border-white/10">
          <div className="flex items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1747b8] text-white text-xl font-bold flex items-center justify-center shadow-md">
              W
            </div>

            <span className="text-2xl font-bold text-[#1554c7]">orkivo</span>
          </div>
        </div>

        {/* Menu Heading */}
        <div className="px-6 pt-7 pb-3">
          <p className="text-[11px] font-semibold tracking-[2px] text-slate-400 uppercase">
            Main Menu
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 min-h-0 overflow-y-auto px-3 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Profile / Logout */}
        <div className="shrink-0 border-t border-white/10 p-4">
          <button
            onClick={handleLogout}
            className="w-full flex cursor-pointer items-center gap-3 px-4 py-3 rounded-xl text-red-300 hover:bg-red-500/15 hover:text-red-200 transition-all duration-200"
          >
            <LogOut size={19} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default RecruiterSidebar;
