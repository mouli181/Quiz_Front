import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { login } from "../../services/authService";
import { FaEye, FaEyeSlash } from "react-icons/fa";



export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);


  const [formData, setFormData] = useState({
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

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      await login(formData); // token stored inside authService
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid email or password");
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
          Welcome Back 👋
        </h2>

        {error && (
          <div className="bg-red-500/20 text-red-300 p-3 rounded-xl mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="text-sm opacity-80">Email</label>
            <input
              type="email"
              name="email"
              required
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-xl bg-white/20 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Enter your email"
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
      placeholder="Enter your password"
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


<Link to="/forgot-password" className="text-purple-400 hover:underline">
  Forgot Password?
</Link>


          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:scale-105 transition-transform py-3 rounded-xl font-semibold shadow-lg"
          >
            {loading ? "Signing In..." : "Login"}
          </button>
        </form>

        <p className="text-sm text-center mt-6 opacity-80">
          Don't have an account?{" "}
          <Link to="/register" className="text-purple-300 hover:underline">
            Register
          </Link>
        </p>

      </motion.div>
    </div>
  );
}
