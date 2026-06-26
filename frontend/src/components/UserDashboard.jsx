import React from "react";
import { Link, useLocation } from "react-router-dom";
import { PencilLine, Inbox, ShieldOff, LogOut, Send, Trash2} from "lucide-react";

const Dashboard = ({ onLogout, collapsed }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ to, icon: Icon, label, isPrimary }) => {
    const active = isActive(to);
    
    return (
      <Link
        to={to}
        className={`
          group relative flex items-center gap-3 rounded-xl transition-all duration-200
          ${collapsed ? 'justify-center p-3' : 'px-4 py-3'}
          ${active 
            ? isPrimary 
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30' 
              : 'bg-blue-500 text-white shadow-md'
            : 'text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-600'
          }
        `}
      >
        <Icon 
          size={20} 
          className={`${active ? 'text-white' : 'text-gray-600 group-hover:text-blue-600'} transition-colors`}
        />
        {!collapsed && (
          <span className="font-medium text-sm">{label}</span>
        )}
        {collapsed && !active && (
          <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
            {label}
          </div>
        )}
      </Link>
    );
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-b from-gray-50 to-white border-r border-gray-200 transition-all duration-300 flex flex-col ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      <div className={`p-4 ${collapsed ? 'px-2' : ''}`}>
        {/* Top section: Navigation Links */}
        <div className="space-y-2 flex-grow">
          <NavLink 
            to="/compose" 
            icon={PencilLine} 
            label="Compose" 
            isPrimary 
          />
          
          <div className="pt-2">
            <NavLink 
              to="/inbox" 
              icon={Inbox} 
              label="Inbox" 
            />
            
            <NavLink 
              to="/sent" 
              icon={Send} 
              label="Sent" 
            />
            
            <NavLink 
              to="/spam" 
              icon={ShieldOff} 
              label="Spam" 
            />

            {/* Added Trash link */}
            <NavLink 
              to="/trash" 
              icon={Trash2} 
              label="Trash" 
            />
          </div>
        </div>

        {/* Bottom section: Logout button */}
        <div className="pt-6 mt-auto">
          <button
            onClick={onLogout}
            className={`
              group w-full flex items-center gap-3 rounded-xl transition-all duration-200
              ${collapsed ? 'justify-center p-3' : 'px-4 py-3'}
              text-red-600 hover:bg-red-50 hover:text-red-700 border border-transparent hover:border-red-200
            `}
          >
            <LogOut size={20} className="text-red-600 group-hover:text-red-700" />
            {!collapsed && <span className="font-medium text-sm">Logout</span>}
            {collapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                Logout
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;