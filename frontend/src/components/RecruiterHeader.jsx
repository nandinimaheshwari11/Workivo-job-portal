import { Menu, ChevronDown } from "lucide-react";

function RecruiterHeader({ setMenuOpen }) {
  const username = localStorage.getItem("username") || "Recruiter Name";

  return (
    <>
      {/* Phone Header */}
      <header className="sm:hidden h-16 bg-white border-b border-blue-100 shadow-lg shadow-blue-900/10 flex items-center px-4 text-white shadow-md">
        <button onClick={() => setMenuOpen(true)} className="text-blue-800">
          <Menu size={25} />
        </button>

        <div className=" px-4 py-4 flex items-center gap-1 p">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#2563eb] to-[#1747b8] text-white text-xl font-bold flex items-center justify-center shadow-md">
            W
          </div>

          <span className="text-2xl font-bold text-[#1554c7]">orkivo</span>
        </div>

        <div className=" px-2 ml-auto flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-full bg-[#7C3AED]
          text-white flex items-center justify-center font-semibold"
          >
            {username.charAt(0).toUpperCase()}
          </div>

          <div>
            <p className="text-sm font-semibold text-[#7C3AED]">{username}</p>
            <p className="text-xs text-slate-600">Recruiter</p>
          </div>
        </div>
      </header>

      {/* Laptop Header */}
      <header className="hidden sm:flex h-16 bg-white border-b border-blue-100 shadow-lg shadow-blue-900/10 items-center justify-end px-6 text-white shadow-md">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-full bg-[#7C3AED] text-white flex items-center justify-center font-semibold">
            {username.charAt(0).toUpperCase()}
          </div>

          <div>
            <p className="text-sm font-semibold text-[#7C3AED]">{username}</p>
            <p className="text-xs text-slate-600">Recruiter</p>
          </div>

          <ChevronDown size={17} className="text-white" />
        </div>
      </header>
    </>
  );
}

export default RecruiterHeader;
