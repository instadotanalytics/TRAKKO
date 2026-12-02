import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

// ======================================
// NEWSLETTER API INSTANCE
// ======================================

const newsletterAPI = axios.create({
  baseURL: `${API_URL}/newsletter`,
  headers: {
    "Content-Type": "application/json",
  },
});

// ======================================
// ADMIN AUTHENTICATION TOKEN
// ======================================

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

// ======================================
// SUBSCRIBE TO NEWSLETTER
// PUBLIC API: POST /
// ======================================

export const subscribeNewsletter = async (email) => {
  try {
    const response = await newsletterAPI.post("/", {
      email: email.trim().toLowerCase(),
    });

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        "Newsletter subscription failed. Please try again."
    );
  }
};

// ======================================
// GET ALL SUBSCRIBERS
// ADMIN API: GET /
// ======================================

export const getSubscribers = async (params = {}) => {
  try {
    const response = await newsletterAPI.get("/", {
      params,
    });

    // Return nested data containing subscribers,
    // pagination and stats.
    return response.data.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        "Unable to fetch newsletter subscribers."
    );
  }
};

// ======================================
// UPDATE SUBSCRIBER
// ADMIN API: PATCH /:id
// ======================================

export const updateSubscriber = async (id, data) => {
  try {
    const response = await newsletterAPI.patch(`/${id}`, data);

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        "Unable to update subscriber."
    );
  }
};

// ======================================
// DELETE SUBSCRIBER
// ADMIN API: DELETE /:id
// ======================================

export const deleteSubscriber = async (id) => {
  try {
    const response = await newsletterAPI.delete(`/${id}`);

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        "Unable to delete subscriber."
    );
  }
};

// ======================================
// EXPORT API
// ======================================

export default newsletterAPI;