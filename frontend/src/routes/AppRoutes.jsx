import { Routes, Route, Link } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

// Main Pages
import Home from "../pages/Home";






// Blog Pages
import Blogs from "../pages/blogs/Blogs";
import BlogDetails from "../pages/blogs/BlogDetails";

// Legal Pages
import PrivacyPolicy from "../pages/PrivacyPolicy";
import Terms from "../pages/Terms";
import Features from "../pages/features/Features";
import About from "../pages/about/About";
import Solutions from "../pages/solutions/Solutions";
import Industries from "../pages/industries/Industries";
import BookDemo from "../components/demo/BookDemo";
import Contact from "../components/contact/Contact";


// 404 Page
const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-5 bg-[#F7FAFC]">

      <h1 className="text-8xl font-bold text-[#0CA6B7]">
        404
      </h1>

      <h2 className="text-2xl md:text-3xl font-bold text-[#111827] mt-4">
        Page Not Found
      </h2>

      <p className="text-[#536B89] mt-3 max-w-md">
        Sorry, the page you are looking for does not exist or may have been moved.
      </p>

      <Link
        to="/"
        className="primary-btn inline-flex mt-7"
      >
        Back to Home
      </Link>

    </div>
  );
};

// Main Routes
const AppRoutes = () => {
  return (
    <Routes>

      {/* Website Layout */}
      <Route element={<MainLayout />}>

        {/* Home */}
        <Route index element={<Home />} />

        {/* About */}
        <Route path="about" element={<About/>} />

        {/* Features */}
        <Route path="features" element={<Features/>} />

        {/* Solutions */}
        <Route path="solutions" element={<Solutions/>} />

        {/* Industries */}
        <Route path="industries" element={<Industries/>} />

        {/* Blog Listing */}
        <Route path="blogs" element={<Blogs />} />

        {/* Individual Blog */}
        <Route path="blogs/:slug" element={<BlogDetails />} />

        {/* Contact */}
        <Route path="contact" element={<Contact/>} />

        {/* Book a Demo */}
        <Route path="book-a-demo" element={<BookDemo/>} />

        {/* Privacy Policy */}
        <Route
          path="privacy-policy"
          element={<PrivacyPolicy />}
        />

        {/* Terms & Conditions */}
        <Route
          path="terms-and-conditions"
          element={<Terms />}
        />

      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
};

export default AppRoutes;