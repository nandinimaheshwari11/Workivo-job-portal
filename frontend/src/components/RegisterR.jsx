import { User, Mail, Lock, Eye } from "lucide-react";

function RegisterR() {
  return (
    <div className=" bg-[#f7fbff] px-3 py-3 ">
      <div className="mt-8 sm:mt-4 text-center">
        <h2 className="text-4xl font-bold text-blue-700 sm:text-5xl">
          Create Your Account in Workivo
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-500 sm:text-xl">
          Join Workivo as a Recruiter and Hire top talent
        </p>
      </div>
      {/*form*/}
      <form className="mx-auto mt-4 sm:max-w-xl">
        {/*username*/}
        <div>
          <label className="text-lg font-bold text-blue-950">
            Company Name<span className="text-blue-600"></span>*
          </label>
          <div className="mt-2 flex h-12 items-center rounded-lg border border-blue-200 bg-white px-5 ">
            <User className="h-5 w-6  text-slate-400" />
            <input
              type="text"
              placeholder="Company Name"
              className="ml-5 w-full bg-tranparent text-lg text-slate-700 outline-none placeholder.text-slate-400"
            />
          </div>
        </div>
        {/*Email*/}
        <div className="mt-4">
          <label className="text-lg font-bold text-blue-950">
            Email Address<span className="text-blue-600"></span>*
          </label>
          <div className="mt-2 flex h-12 items-center rounded-lg border border-blue-200 bg-white px-5 ">
            <Mail className="h-5 w-6  text-slate-400" />
            <input
              type="email"
              placeholder="email address"
              className="ml-5 w-full bg-tranparent text-lg text-slate-700 outline-none placeholder.text-slate-400"
            />
          </div>
        </div>
        {/* Profile Picture */}
        <div className="mt-4">
          <label className="text-lg font-bold text-blue-950">
            Profile Picture*
          </label>

          <div className="mt-2 rounded-lg border border-blue-200 bg-white px-2 py-2">
            <input
              type="file"
              accept="image/*"
              className="w-full text-sm text-slate-500
                 file:mr-4 file:rounded-lg
                 file:border-0 file:bg-blue-600
                 file:px-2 file:py-2
                 file:font-semibold file:text-white
                 hover:file:bg-blue-700"
            />
          </div>
        </div>
        {/*password*/}
        <div className="mt-4">
          <label className="text-lg font-bold text-blue-950">
            password<span className="text-blue-600"></span>*
          </label>
          <div className="mt-2 flex h-12 items-center rounded-lg border border-blue-200 bg-white px-5 ">
            <Lock className="h-5 w-6  text-slate-400" />
            <input
              type="password"
              placeholder="password"
              className="ml-5 w-full bg-tranparent text-lg text-slate-700 outline-none placeholder.text-slate-400"
            />
            <Eye className="h-7 w-7 cursor-pointer text-slate-400" />
          </div>
        </div>
        {/*SignUp*/}
        <button
          type="sumbit"
          className="mt-8 flesx h-10 w-full items-center justify-center gap-4 rounded-lg bg-blue-600 text-xl font-bold text-white reansition hover:bg-blue-700"
        >
          SignUp
        </button>
        {/*Login*/}
        <p className="mt-4 text-center text-lg text-slate-400">
          Already have an Account ?
          <button
            type="button"
            className="ml-2 font-bold text-blue-600 hover:underline"
          >
            Login
          </button>
        </p>
      </form>
    </div>
  );
}
export default RegisterR;
