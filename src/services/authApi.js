import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/auth",
});

// Register API
export const registerUser = async (userData) => {
  const response = await API.post("/register", userData);
  return response.data;
};

// Login API
export const loginUser = async (credentials) => {
  const response = await API.post("/login", credentials);
  return response.data;
};

// Get logged-in user profile
export const getProfile = async (token) => {
  const response = await API.get("/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const forgotPassword = async (email) => {
  const response = await API.post("/forgot-password", { email });
  return response.data;
};

export const resetPassword = async (token, password) => {
  const response = await API.post(`/reset-password/${token}`, {
    password,
  });
  return response.data;
};