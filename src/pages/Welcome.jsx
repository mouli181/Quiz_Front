import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="backdrop-blur-lg bg-white/20 p-12 rounded-3xl shadow-2xl text-center w-[420px] border border-white/30"
      >
        <motion.h1
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-bold text-white mb-4"
        >
          🧠 AI Quiz App
        </motion.h1>

        <p className="text-white/80 mb-8">
          Smart quizzes generated instantly using AI.
        </p>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/home")}
          className="bg-white text-indigo-700 px-8 py-3 rounded-xl font-semibold shadow-lg"
        >
          Get Started
        </motion.button>
      </motion.div>
    </div>
  );
}
