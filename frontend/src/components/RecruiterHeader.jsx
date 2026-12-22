import { Menu, ChevronDown } from "lucide-react";

function RecruiterHeader({ setMenuOpen }) {
  const username = localStorage.getItem("username") || "Recruiter Name";
  return (
    <>
      {/* Phone Header */}
      <header className="sm:hidden h-16 bg-white flex items-center px-4">
        <button onClick={() => setMenuOpen(true)} className="text-slate-700">
          <Menu size={25} />
        </button>

        <div className="px-4 py-4 flex items-center">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white text-2xl font-bold flex items-center justify-center">
            W
          </div>
          <span className="text-2xl font-bold text-[#1554c7]">orkivo</span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
            {username.charAt(0).toUpperCase()}
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">{username}</p>
            <p className="text-xs text-slate-500">Recruiter</p>
          </div>
        </div>
      </header>

      {/* Laptop Header */}
      <header className="hidden sm:flex h-16 bg-white items-center justify-end px-6">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
            {username.charAt(0).toUpperCase()}
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">{username}</p>
            <p className="text-xs text-slate-500">Recruiter</p>
          </div>

          <ChevronDown size={17} className="text-slate-500" />
        </div>
      </header>
    </>
  );
}

export default RecruiterHeader;
