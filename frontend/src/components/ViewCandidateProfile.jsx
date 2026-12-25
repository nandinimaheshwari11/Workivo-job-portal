import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiFetch } from "../api";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
  Code,
  FileText,
} from "lucide-react";
import toast from "react-hot-toast";

function ViewCandidateProfile() {
  const { candidateId } = useParams();
  const [candidate, setCandidate] = useState(null);

  useEffect(() => {
    const fetchCandidate = async () => {
      try {
        const response = await apiFetch(`/candidate/${candidateId}`);
        const data = await response.json();

        if (response.ok && data.success) {
          setCandidate(data.candidate);
        } else {
          toast.error(data.message || "Profile not found");
        }
      } catch (error) {
        toast.error("Unable to load candidate profile");
      }
    };

    fetchCandidate();
  }, [candidateId]);

  if (!candidate) {
    return <div className="p-10 text-center">Loading profile...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <p className="text-blue-200 text-sm font-medium mb-6">
            WORKIVO / CANDIDATE PROFILE
          </p>

          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6">
            {candidate.photo ? (
              <img
                src={`https://workivo-backend-myni.onrender.com${candidate.photo}`}
                className="w-32 h-32 rounded-2xl object-cover border-4 border-white/20 shadow-xl"
                alt="Candidate"
              />
            ) : (
              <div className="w-32 h-32 rounded-2xl bg-white/10 flex items-center justify-center">
                <UserRound size={65} />
              </div>
            )}

            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-3xl font-bold">
                {candidate.fullName || candidate.username}
              </h1>
              <p className="text-blue-200 mt-2 text-lg">
                {candidate.headline || "Professional Candidate"}
              </p>
              <p className="text-slate-300 mt-3 text-sm">
                <MapPin className="inline mr-2" size={16} />
                {candidate.location || "Location not provided"}
              </p>
            </div>

            <span className="bg-white/10 border border-white/20 rounded-full px-5 py-2 text-sm">
              Candidate Profile
            </span>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-2xl p-7 shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-5">About Me</h2>
            <p className="text-slate-600 leading-7">
              {candidate.about || "No introduction added yet."}
            </p>
          </section>

          <section className="bg-white rounded-2xl p-7 shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              <Code className="inline mr-2 text-blue-600" />
              Skills & Expertise
            </h2>

            <div className="flex flex-wrap gap-3">
              {(candidate.skills || "")
                .split(",")
                .filter(Boolean)
                .map((skill, i) => (
                  <span
                    key={i}
                    className="bg-blue-50 text-blue-700 border border-blue-100 px-4 py-2 rounded-lg text-sm font-medium"
                  >
                    {skill.trim()}
                  </span>
                ))}
              {!candidate.skills && (
                <p className="text-slate-400">No skills added yet.</p>
              )}
            </div>
          </section>

          <section className="bg-white rounded-2xl p-7 shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              <GraduationCap className="inline mr-2 text-indigo-600" />
              Education
            </h2>
            <p className="text-slate-600 leading-7">
              {candidate.education || "Education details not added."}
            </p>
          </section>

          <section className="bg-white rounded-2xl p-7 shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              <BriefcaseBusiness className="inline mr-2 text-indigo-600" />
              Experience
            </h2>
            <p className="text-slate-600 leading-7">
              {candidate.experience || "No experience details added."}
            </p>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h2 className="text-lg font-bold text-slate-800 mb-5">
              Contact Information
            </h2>

            <div className="space-y-5 text-sm">
              <div className="flex gap-3 items-center">
                <Mail className="text-blue-600" size={19} />
                <span className="text-slate-600 break-all">
                  {candidate.email || "Not provided"}
                </span>
              </div>

              <div className="flex gap-3 items-center">
                <Phone className="text-blue-600" size={19} />
                <span className="text-slate-600">
                  {candidate.phone || "Not provided"}
                </span>
              </div>

              <div className="flex gap-3 items-center">
                <MapPin className="text-blue-600" size={19} />
                <span className="text-slate-600">
                  {candidate.location || "Not provided"}
                </span>
              </div>
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
}

export default ViewCandidateProfile;
