import React, { useState } from "react";
import { forgotPassword } from "../../services/authService";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      setLoading(true);
      await forgotPassword(email);
      setMessage("OTP sent successfully!");
      setTimeout(() => {
        navigate("/reset-password", { state: { email } });
      }, 1200);
    } catch (err) {
      setError(err.response?.data || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 px-4">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-10 w-full max-w-md text-white">

        <h2 className="text-3xl font-bold text-center mb-6">
          Forgot Password
        </h2>

        <p className="text-sm text-center mb-6 opacity-80">
          Enter your registered email to receive reset OTP
        </p>

        {error && (
          <div className="bg-red-500/20 text-red-300 p-3 rounded-xl mb-4 text-sm">
            {error}
          </div>
        )}

        {message && (
          <div className="bg-green-500/20 text-green-300 p-3 rounded-xl mb-4 text-sm">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="email"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-xl bg-white/20 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </form>

      </div>
    </div>
  );
}
