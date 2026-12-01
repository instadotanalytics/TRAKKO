import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const demoAPI = axios.create({
  baseURL: `${API_URL}/demo`,
  headers: {
    "Content-Type": "application/json",
  },
});

// JWT authentication
demoAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("trakko_admin_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Public demo request submission
export const submitDemoRequest = async (formData) => {
  const response = await axios.post(
    `${API_URL}/demo`,
    formData
  );

  return response.data;
};

// Admin: get demo requests
export const getDemoRequests = async (params = {}) => {
  const response = await demoAPI.get("/", { params });
  return response.data.data;
};

// Admin: get one request
export const getDemoRequestById = async (id) => {
  const response = await demoAPI.get(`/${id}`);
  return response.data.data;
};

// Admin: update request
export const updateDemoRequest = async (id, data) => {
  const response = await demoAPI.patch(`/${id}`, data);
  return response.data;
};

// Admin: delete request
export const deleteDemoRequest = async (id) => {
  const response = await demoAPI.delete(`/${id}`);
  return response.data;
};