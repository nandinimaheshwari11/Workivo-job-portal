import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center pt-12 pb-6 sm:pt-15">
      {/*logo*/}
      <div className="flex items-center justify-center">
        <div className="w-26 h-26 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1747b8]!text-[#ffffff] text-6xl font-bold flex items-center justify-center">
          W
        </div>
        <span className="text-6xl font-bold text-[#1554c7] ml-1">orkivo</span>
      </div>

      <div className="mt-8 rounded-full bg-blue-100 px-10 py-3">
        <p className="text-blue-600 font-semibold tracking-[5pxl]">
          BUILD YOUR FUTURE TOGETHER
        </p>
      </div>

      <h1 className="mt-6 text-center text-3xl sm:text-4xl font-bold leading-tight">
        <span>The Career Hub Platform</span> <br />
        <span className="text-blue-600"> for Associations</span>
      </h1>

      <p className="mx-auto mt-8 sm:mt-4 max-w-2xl px-5 text-center text-base leading-relaxed text-slate-500 sm:text-lg">
        India's trusted platform for job seekers bringing together top <br />
        associations,trusted employers.
      </p>

      <div className="mt-4 w-half max-w-md rounded-full bg-blue-700 px-8 py-4 sm:px-6 sm:py-3 text base font-semibold text-white  sm:text-lg">
        <p>Get Started </p>
      </div>
      <div className="mt-10 px-4  text-center sm:px-0 flex w-full max-w-md flex-col gap-6 sm:flex-row">
        <Link
          to="/login-recruiter"
          className="w-full rounded-full  bg-blue-500 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 "
        >
          Login Recruiter
        </Link>
        <Link
          to="/login-candidate"
          className="w-full rounded-full  bg-blue-500 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
        >
          Login candidate
        </Link>
      </div>
      {/*trusted by section*/}
      <div className="mt-16">
        <div className="flex items-center justify-center gap-6">
          <div className="h-px w-12 sm:w-40 bg-blue-200"></div>

          <p className="text-sm sm:text-xl text-blue-900">
            Trusted by{" "}
            <span className="font-bold text-blue-600">1000+ company</span>
          </p>

          <div className="h-px w-12 sm:w-40 bg-blue-200"></div>
        </div>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-6 px-4">
        <span className="text-2xl font-bold text-blue-700">TATA</span>

        <span className="text-xl font-bold text-gray-500">TRUCKEE</span>

        <span className="text-2xl font-bold text-blue-600">WEMSA</span>

        <span className="text-3xl font-bold text-blue-900">evit</span>

        <span className="text-xl font-bold italic text-pink-600">
          FenceBrands
        </span>
      </div>
    </div>
  );
}
export default LandingPage;
