import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Quiz() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const quiz = state?.quiz || [];
  const topic = state?.topic || "General Quiz";

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const QUESTION_TIME = 15;
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);

  if (!quiz.length) return <div>No Quiz Found</div>;

  const progress = ((current + 1) / quiz.length) * 100;

  // ⏱ TIMER LOGIC
  useEffect(() => {
    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const handleNext = () => {
    let updatedScore = score;

    if (selected === quiz[current].answer) {
      updatedScore = score + 1;
      setScore(updatedScore);
    }

    if (current + 1 < quiz.length) {
      setCurrent(current + 1);
      setSelected(null);
      setShowAnswer(false);
      setTimeLeft(QUESTION_TIME); // 🔄 Reset Timer
    } else {
      navigate("/result", {
        state: {
          score: updatedScore,
          total: quiz.length,
          topic: topic,
        },
      });
    }
  };

  const circleRadius = 35;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeOffset =
    (1 - timeLeft / QUESTION_TIME) * circumference;

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 overflow-hidden">

      <motion.div
        key={current}
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-3xl p-10 w-[550px] shadow-2xl text-white"
      >

        {/* ⏱ Circular Timer */}
        <div className="flex justify-center mb-6">
          <div className="relative w-20 h-20">
            <svg className="w-20 h-20 transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r={circleRadius}
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="6"
                fill="none"
              />
              <motion.circle
                cx="40"
                cy="40"
                r={circleRadius}
                stroke={
                  timeLeft > 7
                    ? "#22c55e"
                    : timeLeft > 3
                    ? "#facc15"
                    : "#ef4444"
                }
                strokeWidth="6"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                strokeLinecap="round"
              />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center font-bold text-lg">
              {timeLeft}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white/30 h-2 rounded-full mb-8">
          <motion.div
            className="bg-white h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-sm text-white/80 mb-3">
          Question {current + 1} / {quiz.length}
        </p>

        <h2 className="text-2xl font-semibold mb-8">
          {quiz[current].question}
        </h2>

        {/* Options */}
        <div className="grid gap-4">
          {quiz[current].options.map((option, index) => {
            const isCorrect = option === quiz[current].answer;
            const isSelected = selected === option;

            return (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                key={index}
                onClick={() => {
                  setSelected(option);
                  setShowAnswer(true);
                }}
                className={`p-4 rounded-xl border transition font-medium
                ${
                  showAnswer
                    ? isCorrect
                      ? "bg-green-500 border-green-500"
                      : isSelected
                      ? "bg-red-500 border-red-500"
                      : "bg-white/20 border-white/30"
                    : isSelected
                    ? "bg-white text-indigo-700 border-white"
                    : "bg-white/20 border-white/30"
                }`}
              >
                {option}
              </motion.button>
            );
          })}
        </div>

        {/* Next Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={!selected && timeLeft > 0}
          onClick={handleNext}
          className="mt-8 w-full bg-white text-indigo-700 py-3 rounded-xl font-semibold shadow-lg disabled:opacity-50"
        >
          {current + 1 === quiz.length
            ? "Finish Quiz"
            : "Next Question"}
        </motion.button>
      </motion.div>
    </div>
  );
}
