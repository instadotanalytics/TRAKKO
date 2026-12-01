import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const contactAPI = axios.create({
  baseURL: `${API_URL}/contact`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach admin JWT
contactAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("trakko_admin_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Public contact form submission
export const submitContactForm = async (formData) => {
  const response = await axios.post(
    `${API_URL}/contact`,
    formData
  );

  return response.data;
};

// Admin: fetch contacts
export const getContacts = async (params = {}) => {
  const response = await contactAPI.get("/", { params });
  return response.data.data;
};

// Admin: update contact
export const updateContact = async (id, data) => {
  const response = await contactAPI.patch(`/${id}`, data);
  return response.data;
};

// Admin: delete contact
export const deleteContact = async (id) => {
  const response = await contactAPI.delete(`/${id}`);
  return response.data;
};