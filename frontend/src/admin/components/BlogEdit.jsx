import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "../layouts/AdminLayout";

import AdminLogin from "../pages/AdminLogin";
import Dashboard from "../pages/Dashboard";
import Employees from "../pages/Employees";
import Contacts from "../pages/Contacts";
import Blogs from "../pages/Blogs";
import BlogCreate from "../pages/BlogCreate";
import BlogEdit from "../pages/BlogEdit";
import Categories from "../pages/Categories";
import MediaLibrary from "../pages/MediaLibrary";

import ProtectedRoute from "./ProtectedRoute";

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

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<AdminLogin />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          <Route path="dashboard" element={<Dashboard />} />
          <Route path="employees" element={<Employees />} />
          <Route path="contacts" element={<Contacts />} />

          {/* Blog Management */}
          <Route path="blogs" element={<Blogs />} />
          <Route path="blogs/create" element={<BlogCreate />} />
          <Route path="blogs/edit/:id" element={<BlogEdit />} />

          {/* Category Management */}
          <Route path="categories" element={<Categories />} />

          {/* Media Library */}
          <Route path="media" element={<MediaLibrary />} />

          {/* Other Modules */}
          <Route
            path="demo-requests"
            element={<ComingSoon title="Demo Requests" />}
          />

          <Route
            path="newsletter"
            element={<ComingSoon title="Newsletter Subscribers" />}
          />

          <Route
            path="profile"
            element={<ComingSoon title="My Profile" />}
          />

          <Route
            path="settings"
            element={<ComingSoon title="Settings" />}
          />
        </Route>
      </Route>

      <Route
        path="*"
        element={<Navigate to="/admin/dashboard" replace />}
      />
    </Routes>
  );
};

export default AdminRoutes;