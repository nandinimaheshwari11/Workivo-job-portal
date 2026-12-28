import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="mt-14 border-t border-blue-100 bg-gradient-to-r from-blue-50 to-white">
      <div className="mx-auto max-w-7xl px-3.5 py-4.5">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          {/* Logo*/}
          <div className="flex items-center gap-1">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1747b8] text-white text-xl font-bold flex items-center justify-center shadow-md">
              W
            </div>

            <span className="text-2xl font-bold text-[#1554c7]">orkivo</span>
          </div>

          {/* Quick Links */}
          <div className="flex gap-6 text-sm font-medium text-slate-600">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} Workivo. All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-3">
            <a
              href="#"
              aria-label="LinkedIn"
              className="rounded-full bg-white p-2.5 text-[#1554c7] shadow-sm transition hover:bg-blue-600 hover:text-white"
            >
              <FaLinkedin size={17} />
            </a>

            <a
              href="#"
              aria-label="GitHub"
              className="rounded-full bg-white p-2.5 text-slate-700 shadow-sm transition hover:bg-blue-600 hover:text-white"
            >
              <FaGithub size={17} />
            </a>

            <a
              href="#"
              aria-label="Instagram"
              className="rounded-full bg-white p-2.5 text-pink-500 shadow-sm transition hover:bg-blue-600 hover:text-white"
            >
              <FaInstagram size={17} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
