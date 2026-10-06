import RecruiterHeader from "./RecruiterHeader";
import RecruiterSidebar from "./RecruiterSidebar";
import { useState } from "react";

import {
  BriefcaseBusiness,
  FileText,
  CalendarCheck,
  UserCheck,
} from "lucide-react";

function RecruiterDashboard() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen ">
      {/* Header */}
      <RecruiterHeader setMenuOpen={setMenuOpen} />

      {/* Sidebar */}
      <RecruiterSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {/* Main Content */}
      <main className="sm:ml-60 p-4 sm:p-6">
        {/* Heading */}
        <div className="mb-6 text-center">
          <h1 className="text-4xl sm:text-4xl font-bold text-slate-900">
            Dashboard
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Manage your jobs and applications.
          </p>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {/* Total Jobs */}
          <div className="bg-blue-50 rounded-xl border p-4">
            <div className="flex items-center gap-2">
              <BriefcaseBusiness size={21} className="text-blue-600" />

              <p className="text-sm text-slate-500">Total Jobs</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-2">12</h2>
          </div>

          {/* Total Applications */}
          <div className="bg-purple-50 rounded-xl border p-4">
            <div className="flex items-center gap-2">
              <FileText size={21} className="text-blue-600" />

              <p className="text-sm text-slate-500">Total Applications</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-2">48</h2>
          </div>

          {/* Interviews Scheduled */}
          <div className="bg-orange-50 rounded-xl border p-4">
            <div className="flex items-center gap-2">
              <CalendarCheck size={21} className="text-blue-600" />

              <p className="text-sm text-slate-500">Interviews Scheduled</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-2">8</h2>
          </div>

          {/* Hired Candidates */}
          <div className="bg-green-50 rounded-xl border p-4">
            <div className="flex items-center gap-2">
              <UserCheck size={21} className="text-blue-600" />

              <p className="text-sm text-slate-500">Hired Candidates</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mt-2">5</h2>
          </div>
        </div>
        {/* Recent Jobs */}
        <div className="mt-6 bg-white rounded-xl border p-5">
          <h2 className="text-lg font-semibold text-slate-900">Recent Jobs</h2>

          <p className="text-sm text-slate-500 mt-2">No jobs posted yet.</p>
        </div>

        {/* Recent Applications */}
        <div className="mt-6 bg-white rounded-xl border p-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Applications
          </h2>

          <p className="text-sm text-slate-500 mt-2">No applications yet.</p>
        </div>
      </main>
    </div>
  );
}

export default RecruiterDashboard;
