import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../services/api";

export default function Result() {
  const navigate = useNavigate();
  const location = useLocation();
  const hasSaved = useRef(false);


  if (!location.state) {
    return (
      <div className="text-white text-center mt-10">
        No result found. Please complete the quiz.
      </div>
    );
  }

const { score = 0, total = 0, topic = "General Quiz" } = location.state;

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = percentage >= 50;


useEffect(() => {
  if (hasSaved.current) return;

  if (score > 0 && total > 0) {
    hasSaved.current = true;

    api.post("/quiz/save", {
      score,
      total,
      topic
    })
      .then(() => {
        console.log("Result saved successfully");
      })
      .catch((err) => {
        console.error("Error saving result:", err);
      });
  }
}, [score, total, topic]);



  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 text-white px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-10 w-full max-w-md text-center"
      >
        <h1 className="text-3xl font-bold mb-6">Quiz Result</h1>

        <div className="text-3xl font-bold mb-4">
          {score} / {total}
        </div>

        <div className="text-xl mb-4">
          {percentage}%
        </div>

        <div
          className={`mb-6 ${
            passed ? "text-green-400" : "text-red-400"
          }`}
        >
          {passed ? "🎉 Passed" : "❌ Failed"}
        </div>

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-indigo-600 px-6 py-2 rounded-xl"
        >
          Go to Dashboard
        </button>
      </motion.div>
    </div>
  );
}
