import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

// ======================================
// PUBLIC API
// ======================================

export const getPublicBlogs = async (params = {}) => {
  const response = await axios.get(`${API_URL}/blogs`, {
    params,
  });

  return response.data.data;
};

export const getPublicBlogBySlug = async (slug) => {
  const response = await axios.get(
    `${API_URL}/blogs/slug/${slug}`
  );

  return response.data.data.blog;
};

// ======================================
// ADMIN API
// ======================================

const blogAdminAPI = axios.create({
  baseURL: `${API_URL}/blogs`,
});

blogAdminAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("trakko_admin_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

blogAdminAPI.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("trakko_admin_token");
      localStorage.removeItem("trakko_admin");

      window.location.href = "/admin/login";
    }

    return Promise.reject(error);
  }
);

export const getAdminBlogs = async (params = {}) => {
  const response = await blogAdminAPI.get("/admin", {
    params,
  });

  return response.data.data;
};

export const getAdminBlogById = async (id) => {
  const response = await blogAdminAPI.get(`/admin/${id}`);

  return response.data.data.blog;
};

export const createBlog = async (blogData) => {
  const response = await blogAdminAPI.post("/admin", blogData);

  return response.data.data.blog;
};

export const updateBlog = async (id, blogData) => {
  const response = await blogAdminAPI.put(
    `/admin/${id}`,
    blogData
  );

  return response.data.data.blog;
};

export const deleteBlog = async (id) => {
  const response = await blogAdminAPI.delete(`/admin/${id}`);

  return response.data;
};