import { Briefcase, MapPin, Search } from "lucide-react";

function Home() {
  return (
    <div className="min-h-screen bg-blue-100">
      {/*Logo*/}
      <div className="px-6 py-6 flex items-center">
        <div className="w-15 h-15 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1747b8]!text-[#ffffff] text-2xl font-bold flex items-center justify-center">
          W
        </div>
        <span className="text-2xl font-bold text-[#1554c7] ml-0.5">orkivo</span>
      </div>
      {/*Hero*/}
      <section className="px-10 pt-0.5">
        {/*small badge*/}
        <span className="inline-block rounded-full bg-blue-50 px-2 py-2 text-sm font-medium text-blue-600">
          Looking for a job?
        </span>
        {/*Main Heading*/}
        <h2 className="mt-5 text-4xl font-bold leading-tight text-slate-900">
          Explore More Than
          <br />
          <span className="text-blue-600">10000+</span>Jobs
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-500">
          Explore exciting opportunities from top companies, discover your
          perfect job and take the next step in your carrer
        </p>
        {/*search Box*/}
        <div className="max-auto mt-7 rounded-2xl border border-slate-200 bg-white p-2 shadow-md lg:max-w-4xl">
          <div className="flex flex-col gap-2 lg:flex-row">
            {/*Job Title*/}
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
              <Briefcase className="h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Job title"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            {/*Location*/}
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
              <MapPin className="h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Loction"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            {/*Search Button */}
            <button className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700">
              <Search className="h-5 w-5" />
              Search
            </button>
          </div>
        </div>
        {/*Explore Jobs*/}
        <section className="mx-auto max-w-6xl px-6 py-12">
          <h2 className="text-4xl font-bold text-slate-900">Explore Jobs</h2>
          <p className="mt-1 text-1xl text-slate-600">
            Get your desired job from top companies
          </p>
        </section>
      </section>
    </div>
  );
}
export default Home;
