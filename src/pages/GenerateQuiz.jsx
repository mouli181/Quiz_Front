import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateQuiz } from "../services/gemini";

export default function GenerateQuiz() {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!topic) return;

    try {
      setLoading(true);
      const quiz = await generateQuiz(topic, difficulty, count);
      navigate("/quiz", {
  state: {
    quiz,
    topic: topic   // 👈 pass topic here
  }
});

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">

      {/* Animated Background Blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-6">

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl p-10 w-[450px] shadow-2xl text-white"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">
            🎯 Create Your Quiz
          </h2>

          {/* Topic Input */}
          <div className="mb-6">
            <label className="block mb-2 text-sm text-white/80">
              Quiz Topic
            </label>
            <input
              type="text"
              placeholder="e.g. React, Java, Python"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white transition"
            />
          </div>

          {/* Difficulty */}
          <div className="mb-6">
            <label className="block mb-2 text-sm text-white/80">
              Difficulty
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white transition"
            >
              <option className="text-black">Easy</option>
              <option className="text-black">Medium</option>
              <option className="text-black">Hard</option>
            </select>
          </div>

          {/* Question Count */}
          <div className="mb-8">
            <label className="block mb-2 text-sm text-white/80">
              Number of Questions
            </label>
            <input
              type="number"
              min="3"
              max="10"
              value={count}
              onChange={(e) => setCount(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white transition"
            />
          </div>

          {/* Generate Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-white text-indigo-700 font-semibold py-3 rounded-xl shadow-lg hover:bg-gray-200 transition"
          >
            {loading ? "Generating..." : "Generate Quiz"}
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
