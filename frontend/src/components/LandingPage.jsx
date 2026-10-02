function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center pt-25 sm:pt-15">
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
      <div className="mt-10 px-6 sm:px-0 flex w-full max-w-md flex-col gap-6 sm:flex-row">
        <button className="w-full rounded-full  bg-blue-500 px-8 py-3 font-semibold text-white transition hover:bg-blue-700 ">
          Login
        </button>
        <button className="w-full rounded-full  bg-blue-500 px-8 py-3 font-semibold text-white transition hover:bg-blue-700">
          SignUp
        </button>
      </div>
    </div>
  );
}
export default LandingPage;
