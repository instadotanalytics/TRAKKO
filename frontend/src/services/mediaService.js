import { adminAPI } from "./adminService";

// ======================================
// MEDIA VALIDATION
// ======================================

const validateMediaFile = (file) => {
  if (!file) {
    throw new Error("Please select an image to upload.");
  }

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
  ];

  if (!allowedTypes.includes(file.type)) {
    throw new Error(
      "Only JPG, PNG, WEBP and GIF images are allowed."
    );
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image size must not exceed 5MB.");
  }
};

// ======================================
// GET MEDIA
// ======================================

export const getMedia = async (params = {}) => {
  try {
    const response = await adminAPI.get("/media", {
      params,
    });

    return response.data.data;
  } catch (error) {
    console.error(
      "Get Media Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// ======================================
// UPLOAD MEDIA
// ======================================

export const uploadMedia = async (file) => {
  try {
    validateMediaFile(file);

    const formData = new FormData();
    formData.append("file", file);

    const response = await adminAPI.post(
      "/media/upload",
      formData
    );

    return response.data.data;
  } catch (error) {
    console.error(
      "Upload Media Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// ======================================
// DELETE MEDIA
// ======================================

export const deleteMedia = async (id) => {
  try {
    if (!id) {
      throw new Error("Media ID is required.");
    }

    const response = await adminAPI.delete(`/media/${id}`);

    return response.data;
  } catch (error) {
    console.error(
      "Delete Media Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// ======================================
// EXPORT
// ======================================

export default {
  getMedia,
  uploadMedia,
  deleteMedia,
};