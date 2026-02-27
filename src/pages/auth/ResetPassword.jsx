import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { resetPassword, forgotPassword } from "../../services/authService";
import { FaEye, FaEyeSlash } from "react-icons/fa";


export default function ResetPassword() {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
    const [showPassword, setShowPassword] = useState(false);

  const [resendTimer, setResendTimer] = useState(30);
  const [resending, setResending] = useState(false);

  // Countdown timer
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => {
        setResendTimer(resendTimer - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      setLoading(true);
      await resetPassword({ email, otp, newPassword });
      setMessage("Password updated successfully!");
      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (err) {
      setError(err.response?.data || "Invalid OTP or error");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      setResending(true);
      await forgotPassword(email);
      setMessage("New OTP sent successfully!");
      setResendTimer(30); // restart timer
    } catch (err) {
      setError(err.response?.data || "Failed to resend OTP");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 px-4">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-10 w-full max-w-md text-white">

        <h2 className="text-3xl font-bold text-center mb-6">
          Reset Password
        </h2>

        <p className="text-sm text-center mb-6 opacity-80">
          OTP sent to: <span className="font-semibold">{email}</span>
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
            type="text"
            maxLength={6}
            required
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full p-3 rounded-xl bg-white/20 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <div className="relative">
  <input
    type={showPassword ? "text" : "password"}
    required
    placeholder="Enter New Password"
    value={newPassword}
    onChange={(e) => setNewPassword(e.target.value)}
    className="w-full p-3 pr-12 rounded-xl bg-white/20 border border-white/20 focus:ring-2 focus:ring-purple-400"
  />

  {/* Eye Button */}
  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-sm opacity-70 hover:opacity-100"
  >
{showPassword ? <FaEyeSlash /> : <FaEye />}
  </button>
</div>


          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            {loading ? "Updating..." : "Reset Password"}
          </button>

          {/* RESEND SECTION */}
          <div className="text-center text-sm mt-4">
            {resendTimer > 0 ? (
              <p className="opacity-70">
                Resend OTP in {resendTimer}s
              </p>
            ) : (
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={resending}
                className="text-purple-300 hover:underline"
              >
                {resending ? "Resending..." : "Resend OTP"}
              </button>
            )}
          </div>

        </form>
      </div>
    </div>
  );
}
