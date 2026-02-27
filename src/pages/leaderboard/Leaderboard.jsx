import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaCrown } from "react-icons/fa";
import api from "../../services/api";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";


export default function Leaderboard() {
  const [leaders, setLeaders] = useState([]);
  const [topic, setTopic] = useState("All");

  const [open, setOpen] = useState(false);

const topics = ["All", "Java", "Python", "React", "JavaScript"];


  const loggedUser = localStorage.getItem("username"); // make sure you store username at login

  useEffect(() => {
    fetchLeaderboard();
  }, [topic]);

  const fetchLeaderboard = async () => {
    try {
      const url =
        topic === "All"
          ? "/leaderboard"
          : `/leaderboard?topic=${topic}`;

      const res = await api.get(url);
      setLeaders(res.data);
    } catch (err) {
      console.error("Error fetching leaderboard", err);
    }
  };

  const getMedal = (index) => {
    if (index === 0) {
      return <FaCrown className="text-yellow-400 text-xl" />;
    }
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return `#${index + 1}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center px-4 text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-8 w-full max-w-3xl"
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          🏆 Leaderboard
        </h2>

        {/* Topic Filter */}
        {/* Topic Filter */}
{/* Glass Topic Filter */}
<div className="mb-6 flex justify-center relative">
  <div className="relative w-52">
    
    {/* Selected Box */}
    <div
      onClick={() => setOpen(!open)}
      className="bg-white/10 backdrop-blur-lg border border-white/30 
                 rounded-2xl px-4 py-3 flex justify-between items-center 
                 cursor-pointer hover:bg-white/20 transition-all duration-300"
    >
      <span>{topic}</span>
      <ChevronDown
        size={18}
        className={`transition-transform duration-300 ${
          open ? "rotate-180" : ""
        }`}
      />
    </div>

    {/* Dropdown Options */}
    {open && (
      <div className="absolute mt-2 w-full bg-white/10 backdrop-blur-xl 
                      border border-white/20 rounded-2xl shadow-xl 
                      overflow-hidden z-50">
        {topics.map((t) => (
          <div
            key={t}
            onClick={() => {
              setTopic(t);
              setOpen(false);
            }}
            className="px-4 py-3 hover:bg-white/20 
                       cursor-pointer transition-all duration-200"
          >
            {t}
          </div>
        ))}
      </div>
    )}
  </div>
</div>



        <div className="space-y-4">
          {leaders.map((item, index) => {
            const isCurrentUser = item[0] === loggedUser;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-4 rounded-2xl border ${
                  isCurrentUser
                    ? "bg-green-500/20 border-green-400"
                    : "bg-white/10 border-white/20"
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg">
                      {getMedal(index)}
                    </span>

                    <span className="text-lg font-medium">
                      {item[0]}
                      {isCurrentUser && (
                        <span className="ml-2 text-sm text-green-300">
                          (You)
                        </span>
                      )}
                    </span>
                  </div>

                  <span className="font-semibold">
                    {item[1]}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-white/20 rounded-full h-3">
                  <div
                    className="h-3 rounded-full bg-gradient-to-r from-indigo-400 to-purple-500 transition-all duration-700"
                    style={{ width: `${item[1]}%` }}
                  ></div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
