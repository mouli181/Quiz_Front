import api from "./api";
import axios from "axios";


export const register = async (userData) => {
  const res = await api.post("/auth/register", userData);
  return res.data;   // just return response, don't store token
};


const API_URL = "https://quiz-back-2.onrender.com/api/auth";

export const login = async (data) => {
  const response = await axios.post(`${API_URL}/login`, data);

  // 🔥 STORE TOKEN HERE
localStorage.setItem("token", response.data.token);
localStorage.setItem("username", response.data.username);

  return response.data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const getUsername = () => {
  return localStorage.getItem("username");
};


// 🔹 Verify OTP
export const verifyOtp = async (email, otp) => {
  const response = await api.post("/auth/verify-otp", {
    email,
    otp,
  });

  return response.data;
};

// 🔹 Resend OTP (optional for later)
export const resendOtp = async (email) => {
  const response = await api.post("/auth/register", {
    email,
  });

  return response.data;
};

export const forgotPassword = (email) =>
  api.post("/auth/forgot-password", { email });

export const resetPassword = (data) =>
  api.post("/auth/reset-password", data);
