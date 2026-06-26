import React from "react";
import { Mail, Inbox, Send, PencilLine, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import useUserStore from "../store/useUserStore";

const User = () => {
  const user = useUserStore((state) => state.user);

  const quickActions = [
    {
      icon: PencilLine,
      title: "Compose Email",
      description: "Write a new message",
      color: "from-blue-500 to-indigo-500",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      link: "/compose"
    },
    {
      icon: Inbox,
      title: "Check Inbox",
      description: "View received messages",
      color: "from-purple-500 to-pink-500",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      link: "/inbox"
    },
    {
      icon: Send,
      title: "Sent Messages",
      description: "Review sent emails",
      color: "from-green-500 to-teal-500",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      link: "/sent"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
      <div className="max-w-5xl mx-auto">
        {/* Welcome Header */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-2xl shadow-lg">
                <Sparkles size={32} className="text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Welcome back!
                </h1>
                <p className="text-xl text-gray-600 mt-1">
                  {user?.email || "user@example.com"}
                </p>
              </div>
            </div>
            <p className="text-gray-500 mt-4">
              Manage your emails efficiently with our streamlined interface. Get started by selecting an action below.
            </p>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Mail size={24} className="text-blue-600" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <Link to={action.link} key={index}>
                <div
                  className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border-2 border-transparent hover:border-blue-200"
                >
                  <div className={`${action.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <action.icon size={28} className={action.iconColor} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {action.title}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {action.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="bg-white/20 p-3 rounded-xl">
              <Mail size={24} className="text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-lg mb-2">
                Getting Started
              </h3>
              <p className="text-blue-100">
                Use the sidebar on the left to navigate between different sections. Compose new emails, check your inbox, or manage spam messages with ease.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;