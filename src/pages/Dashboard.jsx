import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import {
  isAuthenticated,
  logout,
  getUsername,
} from "../services/authService";

export default function Dashboard() {
  const navigate = useNavigate();
  const userName = getUsername();

  // 🔒 Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">

     

      {/* Floating Background Blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
      <div className="absolute top-20 right-0 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center pt-20 px-6 text-white">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-bold mb-4"
        >
          Welcome Back 👋
        </motion.h1>

        <p className="text-white/80 mb-12 text-center max-w-lg">
          Generate AI-powered quizzes instantly and test your knowledge
          with smart interactive questions.
        </p>

        {/* Main Action Card */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl p-10 w-[420px] shadow-2xl"
        >
          <h2 className="text-2xl font-semibold mb-4">
            🎯 Generate New Quiz
          </h2>

          <p className="text-white/80 mb-6">
            Create a customized quiz on any topic using AI.
          </p>

          <button
            onClick={() => navigate("/generate")}
            className="w-full bg-white text-indigo-700 font-semibold py-3 rounded-xl hover:bg-gray-200 transition"
          >
            Start Now
          </button>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 gap-6 mt-16 w-full max-w-lg"
        >
          <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl text-center border border-white/30">
            <h3 className="text-3xl font-bold">AI</h3>
            <p className="text-white/70 text-sm mt-2">
              Powered Questions
            </p>
          </div>

          <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl text-center border border-white/30">
            <h3 className="text-3xl font-bold">Fast</h3>
            <p className="text-white/70 text-sm mt-2">
              Instant Generation
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
