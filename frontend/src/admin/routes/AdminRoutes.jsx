import { Routes, Route, Navigate } from "react-router-dom";

// Layout
import AdminLayout from "../layouts/AdminLayout";

// Admin Pages
import AdminLogin from "../pages/AdminLogin";
import Dashboard from "../pages/Dashboard";
import Employees from "../pages/Employees";
import Contacts from "../pages/Contacts";
import Blogs from "../pages/Blogs";
import BlogForm from "../pages/BlogForm";
import Categories from "../pages/Categories";
import DemoRequests from "../pages/DemoRequests";
import Newsletter from "../pages/Newsletter";
import Profile from "../pages/Profile";
import Settings from "../pages/Settings";
import MediaLibrary from "../pages/MediaLibrary";

// Authentication
import ProtectedRoute from "./ProtectedRoute";

const AdminRoutes = () => {
  return (
    <Routes>

      {/* ======================================
          ADMIN LOGIN
      ====================================== */}

      <Route
        path="/login"
        element={<AdminLogin />}
      />

      {/* ======================================
          PROTECTED ADMIN ROUTES
      ====================================== */}

      <Route element={<ProtectedRoute />}>

        <Route element={<AdminLayout />}>

          {/* DEFAULT ADMIN ROUTE */}
          <Route
            index
            element={
              <Navigate
                to="dashboard"
                replace
              />
            }
          />

          {/* DASHBOARD */}
          <Route
            path="dashboard"
            element={<Dashboard />}
          />

          {/* EMPLOYEE MANAGEMENT */}
          <Route
            path="employees"
            element={<Employees />}
          />

          {/* CONTACT MANAGEMENT */}
          <Route
            path="contacts"
            element={<Contacts />}
          />

          {/* DEMO REQUESTS */}
          <Route
            path="demo-requests"
            element={<DemoRequests />}
          />

          {/* ======================================
              BLOG MANAGEMENT
          ====================================== */}

          <Route
            path="blogs"
            element={<Blogs />}
          />

          <Route
            path="blogs/create"
            element={<BlogForm />}
          />

          <Route
            path="blogs/edit/:id"
            element={<BlogForm />}
          />

          {/* CATEGORIES */}
          <Route
            path="categories"
            element={<Categories />}
          />

          {/* NEWSLETTER */}
          <Route
            path="newsletter"
            element={<Newsletter />}
          />

          {/* MEDIA LIBRARY */}
          <Route
            path="media"
            element={<MediaLibrary />}
          />

          {/* ADMIN PROFILE */}
          <Route
            path="profile"
            element={<Profile />}
          />

          {/* ADMIN SETTINGS */}
          <Route
            path="settings"
            element={<Settings />}
          />

        </Route>

      </Route>

      {/* ======================================
          INVALID ADMIN ROUTES
      ====================================== */}

      <Route
        path="*"
        element={
          <Navigate
            to="/admin/dashboard"
            replace
          />
        }
      />

    </Routes>
  );
};

export default AdminRoutes;