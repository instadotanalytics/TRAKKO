import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Employees from "../pages/Employees";
import Contacts from "../pages/Contacts";
import Blogs from "../pages/Blogs";
import BlogForm from "../pages/BlogForm";
import Categories from "../pages/Categories";
import MediaLibrary from "../pages/MediaLibrary";
import DemoRequests from "../pages/DemoRequests";
import Newsletter from "../pages/Newsletter";

import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../layouts/AdminLayout";
import AdminLogin from "../pages/AdminLogin";

// ======================================
// COMING SOON
// ======================================

const ComingSoon = ({ title }) => {
  return (
    <div className="rounded-2xl border border-[#E5EAF0] bg-white p-10 text-center">
      <h2 className="text-2xl font-bold text-[#111827]">
        {title}
      </h2>

      <p className="mt-3 text-sm text-[#536B89]">
        This management module is being prepared.
      </p>
    </div>
  );
};

// ======================================
// ADMIN 404
// ======================================

const AdminNotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7FAFC] px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-[#0CA6B7]">
          404
        </h1>

        <h2 className="mt-4 text-xl font-bold text-[#111827]">
          Admin Page Not Found
        </h2>

        <p className="mt-2 text-sm text-[#536B89]">
          The page you are looking for does not exist.
        </p>

        <button
          onClick={() => {
            window.location.href = "/admin/dashboard";
          }}
          className="mt-6 rounded-xl bg-[#0CA6B7] px-6 py-3 font-semibold text-white hover:bg-[#1688B5]"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};

// ======================================
// ADMIN ROUTES
// ======================================

const AdminRoutes = () => {
  return (
    <Routes>
      {/* Admin Login */}
      <Route
        path="login"
        element={<AdminLogin />}
      />

      {/* Protected Admin Pages */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>

          {/* Default Route */}
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          {/* Dashboard */}
          <Route
            path="dashboard"
            element={<Dashboard />}
          />

          {/* Employees */}
          <Route
            path="employees"
            element={<Employees />}
          />

          {/* Contacts */}
          <Route
            path="contacts"
            element={<Contacts />}
          />

          {/* Blogs Listing */}
          <Route
            path="blogs"
            element={<Blogs />}
          />

          {/* Create Blog */}
          <Route
            path="blogs/create"
            element={<BlogForm />}
          />

          {/* Edit Blog */}
          <Route
            path="blogs/edit/:id"
            element={<BlogForm />}
          />

          {/* Categories */}
          <Route
            path="categories"
            element={<Categories />}
          />

          {/* Media Library */}
          <Route
            path="media"
            element={<MediaLibrary />}
          />

          {/* Demo Requests */}
          <Route
            path="demo-requests"
            element={<DemoRequests />}
          />

          {/* Newsletter */}
          <Route
            path="newsletter"
            element={<Newsletter />}
          />

          {/* Profile */}
          <Route
            path="profile"
            element={<ComingSoon title="My Profile" />}
          />

          {/* Settings */}
          <Route
            path="settings"
            element={<ComingSoon title="Settings" />}
          />

        </Route>
      </Route>

      {/* Admin 404 */}
      <Route
        path="*"
        element={<AdminNotFound />}
      />
    </Routes>
  );
};

export default AdminRoutes;