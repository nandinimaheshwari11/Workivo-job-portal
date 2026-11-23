import CandidateSidebar from "./CandidateSidebar";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api";
import { useState, useEffect, use } from "react";
import CandidateHeader from "./CandidateHeader";
import { Send, Clock, Star, ChartNoAxesCombined } from "lucide-react";
function CandidateDashboard() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  //fetch candidate application
  useEffect(() => {
    const getapplication = async () => {
      try {
        const response = await apiFetch("/applications/myapplications", {
          method: "GET",
        });
        //convert data in js object
        const data = await response.json();
        console.log(data.applications);
        if (response.ok && data.success) {
          setApplications(data.applications || []);
        } else {
          setError(data.message || "unable to fetch application");
        }
      } catch (error) {
        console.error(error);
        setError("Unable to connect server");
      } finally {
        setLoading(false);
      }
    };
    getapplication();
  }, []);
  // Calculate total applications
  const totalApplications = applications.length;

  // Calculate pending applications
  const awaitingResponse = applications.filter(
    (app) => app.status === "Applied",
  ).length;

  // Calculate shortlisted applications
  const shortlisted = applications.filter(
    (app) => app.status === "Shortlisted",
  ).length;
  //calculate employer response
  const responded = applications.filter((app) =>
    ["Shortlisted", "Rejected", "Hired"].includes(app.status),
  ).length;
  const responseRate =
    totalApplications === 0
      ? 0
      : Math.round((responded / totalApplications) * 100);
  const dashboardCards = [
    {
      title: "Applications Sent",
      value: totalApplications,
      description: "Total jobs applied for",
      icon: Send,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Awaiting Response",
      value: awaitingResponse,
      description: "Applications under review",
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      title: "Shortlisted",
      value: shortlisted,
      description: "Companies interested in you",
      icon: Star,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Response Rate",
      value: `${responseRate}%`,
      description: "Employer response percentage",
      icon: ChartNoAxesCombined,
      color: "text-green-600",
      bg: "bg-green-50",
    },
  ];
  return (
    <div className="min-h-screen">
      {/* Header */}
      <CandidateHeader setMenuOpen={setMenuOpen} />

      {/* Sidebar */}
      <CandidateSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {/* Main Content */}
      <main className="sm:ml-60 p-4 sm:p-6">
        {/* Heading */}
        <div className="mb-6 text-center">
          <h1 className="text-4xl sm:text-4xl font-bold text-slate-900">
            Dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Track your job search and applications.
          </p>
        </div>
        {/* Loading */}
        {loading ? (
          <p className="text-center text-slate-500">Loading dashboard...</p>
        ) : error ? (
          <p className="text-center text-red-600">{error}</p>
        ) : (
          <>
            {/* Dashboard Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {dashboardCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition  hover:shadow-md"
                  >
                    {/* Card Content */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-500">
                          {card.title}
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-slate-900">
                          {card.value}
                        </h2>
                      </div>

                      {/* Card Icon */}
                      <div className={`${card.bg} rounded-xl p-3`}>
                        <Icon className={`h-7 w-7 ${card.color}`} />
                      </div>
                    </div>

                    <p className="mt-3 text-xs text-slate-500">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
export default CandidateDashboard;
