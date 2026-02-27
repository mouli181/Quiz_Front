import React, { useEffect, useState } from "react";
import api from "../../services/api";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const res = await api.get("/quiz/history");
      setHistory(res.data);
    };
    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 p-8 text-white">
      <h2 className="text-3xl font-bold mb-8 text-center">
        📊 Your Quiz History
      </h2>

      {history.length === 0 ? (
        <p className="text-center opacity-70">
          No quiz attempts yet.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {history.map((item) => (
            <div
              key={item.id}
              className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-white/20"
            >
              <h3 className="text-xl font-semibold mb-2">
                📝 {item.topic}
              </h3>

              <p>
                Score: <span className="font-bold">{item.score}/{item.total}</span>
              </p>

              <p>
                Percentage:{" "}
                <span className="font-bold text-green-300">
                  {item.percentage}%
                </span>
              </p>

              <p className="text-sm opacity-60 mt-2">
                {new Date(item.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
