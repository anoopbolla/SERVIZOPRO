// src/services/api.js
import axios from "axios";

const API_BASE = "http://127.0.0.1:5000"; // backend URL

// Helper: try firstPath then fallbackPath
const tryPost = async (firstPath, fallbackPath, data) => {
  try {
    return await axios.post(`${API_BASE}${firstPath}`, data);
  } catch (err) {
    if (!fallbackPath) throw err;
    return await axios.post(`${API_BASE}${fallbackPath}`, data);
  }
};

const tryGet = async (firstPath, fallbackPath) => {
  try {
    return await axios.get(`${API_BASE}${firstPath}`);
  } catch (err) {
    if (!fallbackPath) throw err;
    return await axios.get(`${API_BASE}${fallbackPath}`);
  }
};

export const registerUser = async (data) => {
  return await axios.post("http://127.0.0.1:5000/auth/register", data);
};

export const loginUser = async (data) => {
  // Try /auth/login, fallback to /login
  return await tryPost("/auth/login", "/login", data);
};

// ✅ USERS (for admin use)
export const getAllUsers = async () => {
  return await tryGet("/auth/users", "/users");
};

// ✅ WALLET
export const getWalletBalance = async (userId) => {
  return await axios.get(`${API_BASE}/wallet/balance/${userId}`);
};

export const addMoneyToWallet = async (payload) => {
  return await axios.post(`${API_BASE}/wallet/add`, payload);
};

// ✅ ORDERS
export const createOrder = async (payload) => {
  try {
    return await axios.post(`${API_BASE}/order/`, payload);
  } catch (err) {
    return await axios.post(`${API_BASE}/order`, payload);
  }
};

export const getOrdersByCustomer = async (customerId) => {
  return await axios.get(`${API_BASE}/order/${customerId}`);
};

export const getOrdersAssignedToCaptain = async (captainId) => {
  return await axios.get(`${API_BASE}/order/assigned/${captainId}`);
};

// ✅ Default export for convenience
export default {
  registerUser,
  loginUser,
  getAllUsers,
  getWalletBalance,
  addMoneyToWallet,
  createOrder,
  getOrdersByCustomer,
  getOrdersAssignedToCaptain,
};