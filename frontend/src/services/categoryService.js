import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const categoryAPI = axios.create({
  baseURL: `${API_URL}/categories`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Admin authentication token
categoryAPI.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("trakko_admin_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Get all categories
export const getCategories = async () => {
  const response = await categoryAPI.get("/");
  return response.data.data;
};

// Get category by ID
export const getCategoryById = async (id) => {
  const response = await categoryAPI.get(`/${id}`);
  return response.data.data;
};

// Create category
export const createCategory = async (data) => {
  const response = await categoryAPI.post("/", data);
  return response.data.data;
};

// Update category
export const updateCategory = async (id, data) => {
  const response = await categoryAPI.put(`/${id}`, data);
  return response.data.data;
};

// Delete category
export const deleteCategory = async (id) => {
  const response = await categoryAPI.delete(`/${id}`);
  return response.data;
};

export default categoryAPI;