import { Menu, ChevronDown } from "lucide-react";

function CandidateHeader({ setMenuOpen }) {
  const username = localStorage.getItem("username") || "Candidate";
  return (
    <>
      {/* Phone Header */}
      <header className="sm:hidden h-16 bg-border-b border-blue-100 shadow-lg shadow-blue-900/10 flex items-center px-4 ">
        <button onClick={() => setMenuOpen(true)} className="text-slate-700">
          <Menu size={25} />
        </button>

        <div className=" px-4 py-4 flex items-center gap-1 p">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#2563eb] to-[#1747b8] text-white text-xl font-bold flex items-center justify-center shadow-md">
            W
          </div>

          <span className="text-2xl font-bold text-[#1554c7]">orkivo</span>
        </div>

        <div className="ml-auto flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 shrink-0 rounded-full bg-[#7C3AED] text-white flex items-center justify-center font-semibold text-lg">
            {username?.charAt(0).toUpperCase()}
          </div>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#7C3AED] whitespace-normal break-all">
              {username}
            </p>
            <p className="text-xs text-slate-500">Candidate</p>
          </div>
        </div>
      </header>

      {/* Laptop Header */}
      <header className="hidden sm:flex h-16 bg-border-b border-blue-100 shadow-lg shadow-blue-900/10 items-center justify-end px-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 shrink-0 rounded-full bg-[#7C3AED] text-white flex items-center justify-center font-semibold">
            {username?.charAt(0).toUpperCase()}
          </div>

          <div>
            <p className="text-sm font-semibold text-[#7C3AED]">{username}</p>
            <p className="text-xs text-slate-600">Candidate</p>
          </div>

          <ChevronDown size={17} className="text-slate-500" />
        </div>
      </header>
    </>
  );
}

export default CandidateHeader;
