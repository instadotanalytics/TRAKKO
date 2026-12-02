import { Routes, Route } from "react-router-dom";

// Public Layout
import MainLayout from "../layouts/MainLayout";

// Public Pages
import Home from "../pages/Home";
import About from "../pages/about/About";
import Features from "../pages/features/Features";
import Solutions from "../pages/solutions/Solutions";
import Industries from "../pages/industries/Industries";
import Blogs from "../pages/blogs/Blogs";
import BlogDetail from "../pages/blogs/BlogDetails";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import Terms from "../pages/Terms";

// Components
import Contact from "../components/contact/Contact";
import BookDemo from "../components/demo/BookDemo";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Website Layout */}
      <Route element={<MainLayout />}>
        {/* Home */}
        <Route index element={<Home />} />

        {/* About */}
        <Route path="about" element={<About />} />

        {/* Features */}
        <Route path="features" element={<Features />} />

        {/* Solutions */}
        <Route path="solutions" element={<Solutions />} />

        {/* Industries */}
        <Route path="industries" element={<Industries />} />

        {/* Blog Listing */}
        <Route path="blogs" element={<Blogs />} />

        {/* Dynamic Blog Details */}
        <Route
          path="blogs/:slug"
          element={<BlogDetail />}
        />

        {/* Contact */}
        <Route path="contact" element={<Contact />} />

        {/* Book Demo */}
        <Route
          path="book-a-demo"
          element={<BookDemo />}
        />

        {/* Privacy Policy */}
        <Route
          path="privacy-policy"
          element={<PrivacyPolicy />}
        />

        {/* Terms */}
        <Route
          path="terms"
          element={<Terms />}
        />
      </Route>
    </Routes>
  );
};

export default AppRoutes;