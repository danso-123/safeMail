import React from "react";
import { Link } from "react-router-dom";
import { PanelLeft, Mail } from "lucide-react";
import useUserStore from "../store/useUserStore";

const Navbar = ({ onToggleDashboard }) => {
  const user = useUserStore((state) => state.user);
  console.log("Navbar user:", user);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
      {/* <div className="max-w-screen-xl mx-auto py-4"> */}
      {/* <div className="flex justify-between items-center py-4 px-4 md:px-8"> */}
      <div className={!user ? "max-w-screen-xl mx-auto py-4" : "flex justify-between items-center py-4 px-4 md:px-8"}>
        <div className="flex justify-between items-center">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            {user && (
              <button
                onClick={onToggleDashboard}
                className="text-white hover:bg-white/20 p-2 rounded-lg transition-all duration-200 active:scale-95"
                aria-label="Toggle Dashboard"
              >
                <PanelLeft size={24} />
              </button>
            )}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="bg-white/10 p-2 rounded-xl group-hover:bg-white/20 transition-all duration-200">
                <Mail size={28} className="text-white" />
              </div>
              <span className="text-white text-2xl font-bold tracking-tight">
                SafeMail
              </span>
            </Link>
          </div>

          {/* Right Section - Auth Links */}
          {!user && (
            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="text-white hover:text-blue-100 px-4 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                Home
              </Link>
              <Link
                to="/login"
                className="text-white hover:bg-white/20 px-5 py-2 rounded-lg font-medium transition-all duration-200 border border-white/30"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-white text-blue-600 hover:bg-blue-50 px-5 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;