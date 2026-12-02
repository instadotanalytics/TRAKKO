import axios from "axios";

// ======================================
// API CONFIGURATION
// ======================================

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

// ======================================
// ADMIN API INSTANCE
// ======================================

export const adminAPI = axios.create({
  baseURL: `${API_URL}/admin`,
  headers: {
    "Content-Type": "application/json",
  },
});

// ======================================
// REQUEST INTERCEPTOR
// ======================================

adminAPI.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("trakko_admin_token");

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ======================================
// RESPONSE INTERCEPTOR
// ======================================

adminAPI.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("trakko_admin_token");
      localStorage.removeItem("trakko_admin");

      if (
        window.location.pathname.startsWith("/admin") &&
        !window.location.pathname.startsWith("/admin/login")
      ) {
        window.location.href = "/admin/login";
      }
    }

    return Promise.reject(error);
  }
);

// ======================================
// GET ADMIN PROFILE
// ======================================

export const getAdminProfile = async () => {
  const response = await adminAPI.get("/me");

  return response.data;
};

// ======================================
// UPDATE ADMIN PROFILE
// ======================================

export const updateAdminProfile = async (data) => {
  const response = await adminAPI.put("/profile", data);

  return response.data;
};

// ======================================
// DEFAULT EXPORT
// ======================================

export default adminAPI;