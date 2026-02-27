import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { register } from "../../services/authService";
import { FaEye, FaEyeSlash } from "react-icons/fa";


export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);


  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleRegister = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    await register(formData);

// 🔥 Pass email to OTP page
    navigate("/verify-otp", { state: { email: formData.email } });


  } catch (err) {
    console.error(err);
    setError("Registration failed");
  } finally {
    setLoading(false);
  }
};




  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 px-4">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-10 w-full max-w-md text-white"
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h2>

        {error && (
          <div className="bg-red-500/20 text-red-300 p-3 rounded-xl mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-5">

          <div>
            <label className="text-sm opacity-80">Username</label>
            <input
              type="text"
              name="username"
              required
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-xl bg-white/20 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Enter username"
            />
          </div>

          <div>
            <label className="text-sm opacity-80">Email</label>
            <input
              type="email"
              name="email"
              required
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-xl bg-white/20 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Enter email"
            />
          </div>
<div>
  <label className="text-sm opacity-80">Password</label>

  <div className="relative mt-1">
    <input
      type={showPassword ? "text" : "password"}
      name="password"
      required
      onChange={handleChange}
      className="w-full p-3 pr-12 rounded-xl bg-white/20 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400"
      placeholder="Enter password"
    />

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
    >
      {showPassword ? <FaEyeSlash /> : <FaEye />}
    </button>
  </div>
</div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:scale-105 transition-transform py-3 rounded-xl font-semibold shadow-lg"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="text-sm text-center mt-6 opacity-80">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-300 hover:underline">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
