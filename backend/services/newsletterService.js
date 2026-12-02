import axios from "axios";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

if (!API_URL) {
  console.error("VITE_API_URL is not configured in frontend .env");
}

const newsletterAPI = axios.create({
  baseURL: `${API_URL}/newsletter`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach admin token when available
newsletterAPI.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("trakko_admin_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Public: Subscribe to newsletter
export const subscribeNewsletter = async (data) => {
  const response = await newsletterAPI.post("/", data);
  return response.data;
};

// Admin: Get subscribers
export const getSubscribers = async (params = {}) => {
  const response = await newsletterAPI.get("/", { params });
  return response.data.data;
};

// Admin: Update subscriber
export const updateSubscriber = async (id, data) => {
  const response = await newsletterAPI.patch(`/${id}`, data);
  return response.data;
};

// Admin: Delete subscriber
export const deleteSubscriber = async (id) => {
  const response = await newsletterAPI.delete(`/${id}`);
  return response.data;
};