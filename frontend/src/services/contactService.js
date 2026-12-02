import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  throw new Error("VITE_API_URL is not configured in environment variables.");
}

const contactAPI = axios.create({
  baseURL: `${API_URL.replace(/\/+$/, "")}/contact`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Admin Authentication
contactAPI.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("trakko_admin_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Public Contact Submission
export const submitContactForm = async (formData) => {
  const response = await contactAPI.post("/", formData);
  return response.data;
};

// Admin: Get Contacts
export const getContacts = async (params = {}) => {
  const response = await contactAPI.get("/", { params });
  return response.data.data;
};

// Admin: Get Single Contact
export const getContactById = async (id) => {
  const response = await contactAPI.get(`/${id}`);
  return response.data.data.contact;
};

// Admin: Update Contact
export const updateContact = async (id, data) => {
  const response = await contactAPI.patch(`/${id}`, data);
  return response.data;
};

// Admin: Delete Contact
export const deleteContact = async (id) => {
  const response = await contactAPI.delete(`/${id}`);
  return response.data;
};

export default contactAPI;