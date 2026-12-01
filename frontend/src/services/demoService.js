import axios from "axios";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

if (!API_URL) {
  console.error("VITE_API_URL is not configured in frontend .env");
}

const demoAPI = axios.create({
  baseURL: `${API_URL}/demo`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Admin JWT authentication
demoAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("trakko_admin_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Public: Submit demo request
export const submitDemoRequest = async (formData) => {
  if (!API_URL) {
    throw new Error("API URL is not configured.");
  }

  const response = await axios.post(
    `${API_URL}/demo`,
    formData,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};

// Admin: Get all demo requests
export const getDemoRequests = async (params = {}) => {
  const response = await demoAPI.get("/", { params });
  return response.data.data;
};

// Admin: Get single demo request
export const getDemoRequestById = async (id) => {
  const response = await demoAPI.get(`/${id}`);
  return response.data.data;
};

// Admin: Update demo request
export const updateDemoRequest = async (id, data) => {
  const response = await demoAPI.patch(`/${id}`, data);
  return response.data;
};

// Admin: Delete demo request
export const deleteDemoRequest = async (id) => {
  const response = await demoAPI.delete(`/${id}`);
  return response.data;
};