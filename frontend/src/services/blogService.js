import axios from "axios";

// ======================================
// API CONFIGURATION
// ======================================

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const BLOG_API_URL = `${API_URL}/blogs`;

// ======================================
// PUBLIC BLOG API
// ======================================

const publicBlogAPI = axios.create({
  baseURL: BLOG_API_URL,
  timeout: 15000,
  headers: {
    Accept: "application/json",
  },
});

// ======================================
// ADMIN BLOG API
// ======================================

const blogAdminAPI = axios.create({
  baseURL: BLOG_API_URL,
  timeout: 20000,
  headers: {
    Accept: "application/json",
  },
});

// ======================================
// ADMIN REQUEST INTERCEPTOR
// ======================================

blogAdminAPI.interceptors.request.use(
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
// ADMIN RESPONSE INTERCEPTOR
// ======================================

blogAdminAPI.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("trakko_admin_token");
      localStorage.removeItem("trakko_admin");

      if (window.location.pathname !== "/admin/login") {
        window.location.href = "/admin/login";
      }
    }

    return Promise.reject(error);
  }
);

// ======================================
// GET PUBLIC BLOGS
// ======================================

export const getPublicBlogs = async (params = {}) => {
  const response = await publicBlogAPI.get("/", {
    params,
  });

  return response.data.data;
};

// ======================================
// GET PUBLIC BLOG BY SLUG
// ======================================

export const getPublicBlogBySlug = async (slug) => {
  if (!slug) {
    throw new Error("Blog slug is required.");
  }

  const response = await publicBlogAPI.get(
    `/slug/${encodeURIComponent(slug)}`
  );

  return response.data.data.blog;
};

// ======================================
// GET ADMIN BLOGS
// ======================================

export const getAdminBlogs = async (params = {}) => {
  const response = await blogAdminAPI.get("/admin", {
    params,
  });

  return response.data.data;
};

// ======================================
// GET SINGLE ADMIN BLOG
// ======================================

export const getAdminBlogById = async (id) => {
  if (!id) {
    throw new Error("Blog ID is required.");
  }

  const response = await blogAdminAPI.get(`/admin/${id}`);

  return response.data.data.blog;
};

// ======================================
// CREATE BLOG
// ======================================

export const createBlog = async (blogData) => {
  const response = await blogAdminAPI.post(
    "/admin",
    blogData
  );

  return response.data.data.blog;
};

// ======================================
// UPDATE BLOG
// ======================================

export const updateBlog = async (id, blogData) => {
  if (!id) {
    throw new Error("Blog ID is required.");
  }

  const response = await blogAdminAPI.put(
    `/admin/${id}`,
    blogData
  );

  return response.data.data.blog;
};

// ======================================
// DELETE BLOG
// ======================================

export const deleteBlog = async (id) => {
  if (!id) {
    throw new Error("Blog ID is required.");
  }

  const response = await blogAdminAPI.delete(`/admin/${id}`);

  return response.data;
};

// ======================================
// UPLOAD BLOG FEATURED IMAGE
// CLOUDINARY
// ======================================

export const uploadBlogImage = async (imageFile) => {
  if (!imageFile) {
    throw new Error("Please select an image.");
  }

  if (!imageFile.type.startsWith("image/")) {
    throw new Error("Only image files are allowed.");
  }

  const formData = new FormData();

  // Backend multer expects field name: image
  formData.append("image", imageFile);

  // Do not manually set Content-Type.
  // Axios/browser will automatically add multipart boundary.
  const response = await blogAdminAPI.post(
    "/admin/upload-image",
    formData
  );

  return response.data.data;
};

// ======================================
// EXPORT API
// ======================================

export { blogAdminAPI };

export default blogAdminAPI;