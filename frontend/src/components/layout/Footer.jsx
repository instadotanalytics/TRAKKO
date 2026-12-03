import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Send,
  Phone,
  MessageCircle,
  Mail,
} from "lucide-react";

import { subscribeNewsletter } from "../../services/newsletterService";

const columns = [
  {
    title: "Company",
    links: [
      { name: "About Us", path: "/about" },
      { name: "Blogs", path: "/blogs" },
      { name: "Contact Us", path: "/contact" },
    ],
  },
  {
    title: "Platform",
    links: [
      { name: "Features", path: "/features" },
      { name: "Solutions", path: "/solutions" },
      { name: "Industries", path: "/industries" },
    ],
  },
];

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
  </svg>
);

const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19C1.96 8.91 1.96 12.5 1.96 12.5s0 3.59.46 5.31a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95c.46-1.72.46-5.31.46-5.31s0-3.59-.46-5.31zM9.95 15.8V9.2l5.76 3.3-5.76 3.3z" />
  </svg>
);

const socialLinks = [
  { name: "LinkedIn", Icon: LinkedInIcon, url: "https://www.linkedin.com/" },
  { name: "Instagram", Icon: InstagramIcon, url: "https://www.instagram.com/" },
  { name: "Facebook", Icon: FacebookIcon, url: "https://www.facebook.com/" },
  { name: "YouTube", Icon: YouTubeIcon, url: "https://www.youtube.com/" },
];

const linkClass =
  "text-[14px] text-[#CBE4E8] hover:text-[#4AE0EC] transition-colors flex items-center gap-2";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Footer = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const currentYear = new Date().getFullYear();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setMessage("Please enter your email address.");
      setMessageType("error");
      return;
    }
    if (!emailRegex.test(normalizedEmail)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      await subscribeNewsletter(normalizedEmail);
      setMessage("Thank you! You have subscribed successfully.");
      setMessageType("success");
      setEmail("");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Subscription failed. Please try again."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    // Outer footer no longer has a dark background, it just holds the elements
    <footer className="relative text-white">
      
      {/* Top Layered Teal Waves - White background stops the black line */}
      <div className="relative h-14 w-full overflow-hidden bg-white sm:h-20">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M0,72 C340,18 680,92 1040,42 C1220,18 1340,26 1440,38 L1440,110 L0,110 Z"
            fill="#CBEFF2"
          />
          <path
            d="M0,44 C240,-4 520,54 800,66 C1080,78 1280,28 1440,52 L1440,110 L0,110 Z"
            fill="#0A5C65"
          />
          <path
            d="M0,66 C280,14 580,86 920,72 C1170,62 1320,34 1440,58 L1440,110 L0,110 Z"
            fill="#053037"
          />
        </svg>
      </div>

      {/* Main Footer Body - Solid colors and no negative margins needed now */}
      <div className="bg-gradient-to-b from-[#053037] via-[#04262C] to-[#031C21]">
        
        {/* Subtle Ambient Glow */}
        <div
          className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-[#0CA6B7]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pt-8">
          
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-[1.5fr_0.8fr_0.8fr_0.9fr_1.1fr_1.5fr] lg:gap-4">
            
            {/* Brand Column */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-1 pr-4">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#10B8C9] text-lg font-extrabold text-white shadow-md shadow-[#10B8C9]/25">
                  T
                </span>
                <span className="leading-none">
                  <span
                    className="block text-lg font-extrabold tracking-wide text-white"
                    style={{ color: "#FFFFFF" }}
                  >
                    TRAKKO
                  </span>
                  <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-wider text-[#9BC0C6]">
                    Workforce Management
                  </span>
                </span>
              </Link>

              <p className="mt-4 max-w-xs text-[14px] leading-6 text-[#B7D5D9]">
                Manage employees, attendance, payroll, leaves, expenses and
                field operations from one platform.
              </p>

              {/* Inline SVG Social Media Icons */}
              <div className="mt-5 flex items-center gap-2.5">
                {socialLinks.map(({ name, Icon, url }) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                    style={{ color: "#FFFFFF" }}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white transition-all hover:border-[#10B8C9] hover:bg-[#10B8C9]"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Company & Platform Columns */}
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[15px] font-bold">
                  <span className="text-white" style={{ color: "#FFFFFF" }}>
                    {col.title}
                  </span>
                </h3>
                <span className="mb-4 mt-1.5 block h-0.5 w-6 rounded-full bg-[#10B8C9]" />
                <ul className="space-y-3">
                  {col.links.map((item) => (
                    <li key={item.name}>
                      <Link to={item.path} className={linkClass}>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Get Started Column */}
            <div>
              <h3 className="text-[15px] font-bold">
                <span className="text-white" style={{ color: "#FFFFFF" }}>
                  Get Started
                </span>
              </h3>
              <span className="mb-4 mt-1.5 block h-0.5 w-6 rounded-full bg-[#10B8C9]" />
              <ul className="space-y-3">
                <li>
                  <Link to="/book-a-demo" className={linkClass}>
                    Book a Demo
                  </Link>
                </li>
                <li>
                  <a
                    href="https://app.trakko.si/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Login to TRAKKO
                  </a>
                </li>
              </ul>
            </div>

            {/* Personal Information Column */}
            <div>
              <h3 className="text-[15px] font-bold leading-tight">
                <span className="text-white" style={{ color: "#FFFFFF" }}>
                  Personal <br className="hidden lg:block" /> Information
                </span>
              </h3>
              <span className="mb-4 mt-1.5 block h-0.5 w-6 rounded-full bg-[#10B8C9]" />
              <ul className="space-y-3">
                <li>
                  <a href="tel:+911234567890" className={linkClass}>
                    <Phone size={15} className="text-[#10B8C9] shrink-0" />
                    +91 12345 67890
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/911234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <MessageCircle size={15} className="text-[#10B8C9] shrink-0" />
                    +91 12345 67890
                  </a>
                </li>
                <li>
                  <a href="mailto:support@trakko.si" className={linkClass}>
                    <Mail size={15} className="text-[#10B8C9] shrink-0" />
                    support@trakko.si
                  </a>
                </li>
              </ul>
            </div>

            {/* Right: "Stay Updated" Newsletter Card */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-1 lg:ml-auto lg:w-full lg:max-w-[300px]">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <Send size={16} className="text-[#18CBE0]" />
                  <h2 className="text-[15px] font-bold">
                    <span className="text-white" style={{ color: "#FFFFFF" }}>
                      Stay Updated
                    </span>
                  </h2>
                </div>

                <p className="mt-2 text-[13px] leading-5 text-[#B7D5D9]">
                  Get product updates, HR insights and TRAKKO news. No spam,
                  unsubscribe anytime.
                </p>

                <form onSubmit={handleSubscribe} className="mt-4">
                  <div className="flex overflow-hidden rounded-xl bg-white p-1 shadow-sm focus-within:ring-2 focus-within:ring-[#18CBE0]/50">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      aria-label="Email address"
                      className="h-9 min-w-0 flex-1 bg-transparent px-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      aria-label="Subscribe to newsletter"
                      className="flex h-9 w-10 shrink-0 items-center justify-center rounded-lg bg-[#10B8C9] text-white transition-colors hover:bg-[#0CA6B7] disabled:opacity-60"
                    >
                      {loading ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <ArrowRight size={16} />
                      )}
                    </button>
                  </div>

                  {message && (
                    <div
                      role="status"
                      className={`mt-2.5 flex items-center gap-1.5 text-[12px] ${
                        messageType === "success"
                          ? "text-emerald-300"
                          : "text-rose-300"
                      }`}
                    >
                      {messageType === "success" ? (
                        <CheckCircle2 size={14} className="shrink-0" />
                      ) : (
                        <AlertCircle size={14} className="shrink-0" />
                      )}
                      <span>{message}</span>
                    </div>
                  )}
                </form>
              </div>
            </div>
            
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row">
            <p className="text-[13px] text-[#9BC0C6]">
              &copy; {currentYear} TRAKKO. All rights reserved.
            </p>

            <div className="flex items-center gap-4 text-[13px] text-[#CBE4E8]">
              <Link
                to="/privacy-policy"
                className="transition-colors hover:text-[#4AE0EC]"
              >
                Privacy Policy
              </Link>
              <span className="text-white/20" aria-hidden="true">
                |
              </span>
              <Link
                to="/terms-and-conditions"
                className="transition-colors hover:text-[#4AE0EC]"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;