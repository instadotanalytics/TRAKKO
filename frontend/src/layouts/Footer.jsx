import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  AlertCircle,
} from "lucide-react";

import { subscribeNewsletter } from "../services/newsletterService";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const currentYear = new Date().getFullYear();

  // ======================================
  // NEWSLETTER SUBSCRIPTION
  // ======================================

  const handleSubscribe = async (event) => {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setMessage("Please enter your email address.");
      setMessageType("error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(normalizedEmail)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await subscribeNewsletter(normalizedEmail);

      setMessage(
        response.message || "Successfully subscribed!"
      );

      setMessageType("success");
      setEmail("");
    } catch (error) {
      setMessage(
        error.message || "Something went wrong. Please try again."
      );

      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  // ======================================
  // FOOTER NAVIGATION LINKS
  // ======================================

  const footerLinks = [
    {
      title: "Company",
      links: [
        { label: "About Us", path: "/about" },
        { label: "Features", path: "/features" },
        { label: "Solutions", path: "/solutions" },
        { label: "Industries", path: "/industries" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Blogs", path: "/blogs" },
        { label: "Contact Us", path: "/contact" },
        { label: "Book a Demo", path: "/book-a-demo" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", path: "/privacy-policy" },
        { label: "Terms & Conditions", path: "/terms-and-conditions" },
      ],
    },
  ];

  // ======================================
  // SOCIAL LINKS
  // Replace homepage URLs with actual
  // TRAKKO social profile URLs later.
  // ======================================

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      url: "https://www.linkedin.com/",
    },
    {
      icon: Instagram,
      label: "Instagram",
      url: "https://www.instagram.com/",
    },
    {
      icon: Globe,
      label: "Website",
      url: "https://trakko.si/",
    },
    {
      icon: Youtube,
      label: "YouTube",
      url: "https://www.youtube.com/",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#101D2C] text-white">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#0CA6B7]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* ======================================
            MAIN FOOTER
        ====================================== */}

        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-5 lg:gap-10 lg:py-20">

          {/* BRAND SECTION */}

          <div className="lg:col-span-2">

            <Link
              to="/"
              className="inline-flex items-center gap-2"
            >
              <span className="text-3xl font-extrabold tracking-tight">
                TRAKKO
              </span>

              <span className="h-2.5 w-2.5 rounded-full bg-[#0CA6B7]" />
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              Simplify workforce management with TRAKKO.
              Manage employees, attendance, payroll, field teams,
              expenses and HR operations from one platform.
            </p>

            {/* LOGIN BUTTON */}

            <a
              href="https://app.trakko.si/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#098B9A]"
            >
              Login to TRAKKO
              <ArrowRight size={17} />
            </a>

            {/* SOCIAL LINKS */}

            <div className="mt-8">

              <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                Follow Us
              </p>

              <div className="flex items-center gap-3">

                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-[#0CA6B7] hover:bg-[#0CA6B7] hover:text-white"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}

              </div>
            </div>

          </div>

          {/* NAVIGATION LINKS */}

          {footerLinks.map((group) => (

            <div key={group.title}>

              <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
                {group.title}
              </h3>

              <ul className="space-y-4">

                {group.links.map((link) => (

                  <li key={link.path}>

                    <Link
                      to={link.path}
                      className="text-sm text-slate-400 transition hover:translate-x-1 hover:text-[#7DD8DC]"
                    >
                      {link.label}
                    </Link>

                  </li>

                ))}

              </ul>

            </div>

          ))}

        </div>

        {/* ======================================
            NEWSLETTER SECTION
        ====================================== */}

        <div className="border-y border-white/10 py-10">

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">

            {/* NEWSLETTER CONTENT */}

            <div>

              <div className="mb-3 flex items-center gap-2 text-[#7DD8DC]">

                <Mail size={20} />

                <span className="text-xs font-bold uppercase tracking-widest">
                  Newsletter
                </span>

              </div>

              <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                Stay Updated with TRAKKO
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-400">
                Subscribe to receive product updates, HR insights,
                workforce management tips and the latest TRAKKO news.
              </p>

            </div>

            {/* NEWSLETTER FORM */}

            <div>

              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-3 sm:flex-row"
              >

                <div className="relative flex-1">

                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setMessage("");
                    }}
                    placeholder="Enter your email address"
                    required
                    disabled={loading}
                    className="w-full rounded-xl border border-white/10 bg-white/5 py-4 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-500 transition focus:border-[#0CA6B7] disabled:opacity-50"
                  />

                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0CA6B7] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#098B9A] disabled:cursor-not-allowed disabled:opacity-60"
                >

                  {loading ? (

                    <>
                      <Loader2
                        size={17}
                        className="animate-spin"
                      />

                      Subscribing
                    </>

                  ) : (

                    <>
                      Subscribe
                      <ArrowRight size={17} />
                    </>

                  )}

                </button>

              </form>

              {/* FEEDBACK MESSAGE */}

              {message && (

                <div
                  className={`mt-4 flex items-start gap-2 text-sm ${
                    messageType === "success"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                  role="status"
                  aria-live="polite"
                >

                  {messageType === "success" ? (

                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0"
                    />

                  ) : (

                    <AlertCircle
                      size={17}
                      className="mt-0.5 shrink-0"
                    />

                  )}

                  <span>{message}</span>

                </div>

              )}

              <p className="mt-3 text-xs text-slate-500">
                By subscribing, you agree to receive updates from TRAKKO.
              </p>

            </div>

          </div>

        </div>

        {/* ======================================
            BOTTOM FOOTER
        ====================================== */}

        <div className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-center text-xs text-slate-500 sm:text-left">
            © {currentYear} TRAKKO. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-500">

            <Link
              to="/privacy-policy"
              className="transition hover:text-[#7DD8DC]"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-and-conditions"
              className="transition hover:text-[#7DD8DC]"
            >
              Terms & Conditions
            </Link>

            <a
              href="https://app.trakko.si/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#7DD8DC]"
            >
              Employee Login
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;