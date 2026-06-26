import React from "react";
import { motion } from "framer-motion";
import { MdSecurity, MdEmail, MdOutlineSpeed } from "react-icons/md";
import { FaRobot } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-black text-white overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <div className="max-w-6xl mx-auto py-20 md:py-32 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300"
        >
          AI-Powered Email Protection
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-gray-300 text-xl mt-6 max-w-3xl mx-auto"
        >
          SafeMail detects and blocks spam, phishing, and scam messages before
          they ever reach your inbox. Smart. Secure. Seamless.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-8 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg shadow-lg text-white text-lg flex items-center gap-2 mx-auto"
          onClick={() => navigate("/signup")}
        >
          Try SafeMail Now <FaRobot />
        </motion.button>
      </div>

      {/* ===== FEATURES ===== */}
      <section id="features" className="py-20 px-6 bg-gray-900/30">
        <h2 className="text-center text-4xl font-bold mb-12 text-blue-300">
          Why Choose SafeMail?
        </h2>
        <div className="grid gap-10 md:grid-cols-3 max-w-6xl mx-auto">
          {/* Feature 1 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-gray-800/50 rounded-lg p-8 text-center shadow-lg"
          >
            <MdSecurity className="text-5xl text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Advanced Spam Detection
            </h3>
            <p className="text-gray-400">
              Our AI model learns from millions of messages to identify spam and
              phishing emails instantly.
            </p>
          </motion.div>

          {/* Feature 2 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-gray-800/50 rounded-lg p-8 text-center shadow-lg"
          >
            <MdEmail className="text-5xl text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Clean Inbox Experience
            </h3>
            <p className="text-gray-400">
              Enjoy a clutter-free inbox where only important messages make it
              through.
            </p>
          </motion.div>

          {/* Feature 3 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-gray-800/50 rounded-lg p-8 text-center shadow-lg"
          >
            <MdOutlineSpeed className="text-5xl text-indigo-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
            <p className="text-gray-400">
              SafeMail scans and filters emails in milliseconds — keeping your
              workflow smooth and secure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="py-6 text-center border-t border-gray-700">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} SafeMail.
        </p>
      </footer>
    </div>
  );
};

export default HomePage;
