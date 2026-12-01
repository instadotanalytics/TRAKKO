import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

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

      if (window.location.pathname.startsWith("/admin")) {
        window.location.href = "/admin/login";
      }
    }

    return Promise.reject(error);
  }
);

// ======================================
// ADMIN PROFILE APIs
// ======================================

// Get logged-in admin profile
export const getAdminProfile = async () => {
  const response = await adminAPI.get("/me");
  return response.data;
};

// Update admin profile
export const updateAdminProfile = async (data) => {
  const response = await adminAPI.put("/profile", data);
  return response.data;
};

export default adminAPI;