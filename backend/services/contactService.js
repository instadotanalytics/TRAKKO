import axios from "axios";
import adminAPI from "./adminService";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Public contact form submission
export const submitContactForm = async (formData) => {
  const response = await axios.post(
    `${API_URL}/contact`,
    formData
  );

  return response.data;
};

// Admin: get all contacts
export const getContacts = async (params = {}) => {
  const response = await adminAPI.get("/../contact", {
    params,
  });

  return response.data.data;
};

// Admin: update contact
export const updateContact = async (id, data) => {
  const response = await adminAPI.patch(
    `/../contact/${id}`,
    data
  );

  return response.data;
};

// Admin: delete contact
export const deleteContact = async (id) => {
  const response = await adminAPI.delete(
    `/../contact/${id}`
  );

  return response.data;
};