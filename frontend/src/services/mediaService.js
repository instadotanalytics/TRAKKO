import { adminAPI } from "../services/adminService.js";

// ======================================
// GET MEDIA
// ======================================

export const getMedia = async (params = {}) => {
  const response = await adminAPI.get("/media", {
    params,
  });

  return response.data.data;
};

// ======================================
// UPLOAD MEDIA
// ======================================

export const uploadMedia = async (file) => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await adminAPI.post(
    "/media/upload",
    formData
  );

  return response.data;
};

// ======================================
// DELETE MEDIA
// ======================================

export const deleteMedia = async (id) => {
  const response = await adminAPI.delete(`/media/${id}`);

  return response.data;
};