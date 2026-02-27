import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { verifyOtp, resendOtp } from "../../services/authService";

export default function OtpVerification() {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [timer, setTimer] = useState(60);

  // ⏳ Countdown timer
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleVerify = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await verifyOtp(email, otp);

      alert("Email verified successfully!");
      navigate("/login");

    } catch (err) {
      setError(err.response?.data || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      setResendLoading(true);
      await resendOtp(email);

      alert("OTP resent successfully!");
      setTimer(60);

    } catch (err) {
      setError("Failed to resend OTP");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 px-4">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-10 w-full max-w-md text-white">

        <h2 className="text-2xl font-bold text-center mb-6">
          Verify OTP
        </h2>

        <p className="text-sm text-center mb-4 opacity-80">
          OTP sent to: <span className="font-semibold">{email}</span>
        </p>

        {error && (
          <div className="bg-red-500/20 text-red-300 p-3 rounded-xl mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleVerify} className="space-y-5">

          <input
            type="text"
            required
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter 6-digit OTP"
            className="w-full p-3 rounded-xl bg-white/20 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 py-3 rounded-xl font-semibold"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        {/* 🔁 RESEND SECTION */}
        <div className="text-center mt-6 text-sm opacity-90">
          {timer > 0 ? (
            <p>Resend OTP in <span className="font-semibold">{timer}s</span></p>
          ) : (
            <button
              onClick={handleResend}
              disabled={resendLoading}
              className="text-purple-300 hover:underline"
            >
              {resendLoading ? "Resending..." : "Resend OTP"}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
