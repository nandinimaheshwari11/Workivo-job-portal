import { User, Mail, Lock, Eye } from "lucide-react";

function RegisterC() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7fbff] px-4 py-4">
      <div className="mt-12 text-center">
        <h2 className="text-4xl font-bold text-blue-700 sm:text-5xl">
          Create Your Account in Workivo
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-500 sm:text-xl">
          Join Workivo as a candidate and take the next step in your carrer
        </p>
      </div>
      {/*form*/}
      <form className="mx-auto mt-6 sm:max-w-xl">
        {/*username*/}
        <div>
          <label className="text-lg font-bold text-blue-950">
            username<span className="text-blue-600"></span>*
          </label>
          <div className="mt-2 flex h-12 items-center rounded-lg border border-blue-200 bg-white px-5 ">
            <User className="h-5 w-6  text-slate-400" />
            <input
              type="text"
              placeholder="username"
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
          className="mt-10 flesx h-10 w-full items-center justify-center gap-4 rounded-lg bg-blue-600 text-xl font-bold text-white reansition hover:bg-blue-700"
        >
          SignUp
        </button>
        {/*Login*/}
        <p className="mt-8 text-center text-lg text-slate-400">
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
export default RegisterC;
