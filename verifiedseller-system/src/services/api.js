import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000/api/";

// -----------------------------
// Axios instance
// -----------------------------
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// -----------------------------
// Auth token
// -----------------------------
export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    localStorage.setItem("token", token);
  } else {
    delete api.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
  }
};

// -----------------------------
// Sellers
// -----------------------------
export const registerSeller = async (data) => {
  try {
    const res = await api.post("sellers/register/", data);
    return res.data;
  } catch (error) {
    return handleError(error);
  }
};

export const loginSeller = async (email, password) => {
  try {
    const res = await api.post("sellers/login/", { email, password });
    if (res.data.token) setAuthToken(res.data.token);
    return res.data;
  } catch (error) {
    return handleError(error);
  }
};

export const getPendingSellers = async () => {
  try {
    const res = await api.get("sellers/pending/");
    return res.data;
  } catch (error) {
    return handleError(error);
  }
};

export const getVerifiedSellers = async () => {
  try {
    const res = await api.get("sellers/verified/");
    return res.data;
  } catch (error) {
    return handleError(error);
  }
};

// -----------------------------
// Buyers
// -----------------------------
export const registerBuyer = async (data) => {
  try {
    const res = await api.post("buyers/register/", data);
    return res.data;
  } catch (error) {
    return handleError(error);
  }
};

export const loginBuyer = async (email, password) => {
  try {
    const res = await api.post("buyers/login/", { email, password });
    if (res.data.token) setAuthToken(res.data.token);
    return res.data;
  } catch (error) {
    return handleError(error);
  }
};

// -----------------------------
// Products
// -----------------------------
export const uploadProduct = async (formData) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return { error: "Not authenticated" };
    const res = await api.post("products/upload/", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    return handleError(error);
  }
};

// -----------------------------
// Reviews
// -----------------------------
export const createReview = async (data) => {
  try {
    const res = await api.post("reviews/create/", data);
    return res.data;
  } catch (error) {
    return handleError(error);
  }
};

export const getSellerReviews = async (sellerId) => {
  try {
    const res = await api.get(`reviews/seller/${sellerId}/`);
    return res.data;
  } catch (error) {
    return handleError(error);
  }
};

// -----------------------------
// Admin
// -----------------------------
export const loginAdmin = async (username, password) => {
  try {
    const res = await api.post("admins/login/", { username, password });
    if (res.data.token) setAuthToken(res.data.token);
    return res.data;
  } catch (error) {
    return handleError(error);
  }
};

export const getAllSellersForAdmin = async () => {
  try {
    const token = localStorage.getItem("token");
    if (token) setAuthToken(token);
    const res = await api.get("admins/sellers/");
    return res.data;
  } catch (error) {
    return handleError(error);
  }
};

export const verifySeller = async (id, action) => {
  try {
    const token = localStorage.getItem("token");
    if (token) setAuthToken(token);
    const res = await api.patch(`admins/sellers/${id}/verify/`, { action });
    return res.data;
  } catch (error) {
    return handleError(error);
  }
};

// -----------------------------
// Helpers
// -----------------------------
export const logout = () => {
  setAuthToken(null);
  localStorage.removeItem("seller");
  localStorage.removeItem("buyer");
};

const handleError = (error) => {
  if (error.response && error.response.data) {
    return { error: error.response.data };
  }
  return { error: "Something went wrong. Please try again." };
};



export const getSellerByBusiness = async (name) => {
  try {
    const res = await axios.get(`${BASE_URL}sellers/by-business/${encodeURIComponent(name)}/`);
    return res.data;
  } catch (err) {
    return { error: err.response?.data?.error || "Seller not found" };
  }
};
