import adminAPI from "./adminService";

export const getDashboardStats = async () => {
  const response = await adminAPI.get("/dashboard/stats");
  return response.data.data;
};