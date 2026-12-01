export const adminLogout = () => {
  localStorage.removeItem("trakko_admin_token");
  localStorage.removeItem("trakko_admin");

  window.location.href = "/admin/login";
};