import { useState } from "react";
import {
  Send,
  User,
  Mail,
  Phone,
  Building2,
  MessageSquare,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { submitContactForm } from "../../services/contactService";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  subject: "",
  message: "",
};

const ContactForm = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    try {
      setLoading(true);
      setMessage("");

      const response = await submitContactForm({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        company: formData.company.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

      if (response.success) {
        setMessage(
          response.message ||
            "Your enquiry has been submitted successfully."
        );

        setMessageType("success");
        setFormData(initialFormData);
      } else {
        throw new Error(
          response.message || "Unable to submit your enquiry."
        );
      }
    } catch (error) {
      console.error(
        "Contact Form Submission Error:",
        error.response?.data || error
      );

      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again."
      );

      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact-form"
      className="section-padding bg-[#F7FAFC]"
    >
      <div className="container-custom">
        <div className="grid items-start gap-14 lg:grid-cols-2">

          {/* Left Content */}
          <div>
            <span className="font-semibold text-[#0CA6B7]">
              Send an Inquiry
            </span>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#111827] md:text-4xl">
              Tell Us How We Can Help Your Business
            </h2>

            <p className="mt-5 leading-8 text-[#536B89]">
              Whether you want to learn more about workforce management,
              explore product features or discuss your business requirements,
              send us a message.
            </p>

            <div className="mt-9 space-y-5">
              {[
                "Get information about TRAKKO features",
                "Discuss your workforce management needs",
                "Ask about product demonstrations",
                "Connect with our business team",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-100 text-[#0CA6B7]">
                    ✓
                  </div>

                  <span className="text-[#536B89]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Demo Card */}
            <div className="mt-10 rounded-2xl border border-[#E5EAF0] bg-white p-6">
              <MessageSquare
                className="text-[#0CA6B7]"
                size={30}
              />

              <h3 className="mt-4 text-xl font-bold text-[#111827]">
                Prefer a Product Demo?
              </h3>

              <p className="mt-2 leading-7 text-[#536B89]">
                Explore TRAKKO and understand how its workforce management
                features work.
              </p>

              <a
                href="/book-a-demo"
                className="mt-4 inline-flex items-center gap-2 font-semibold text-[#0CA6B7]"
              >
                Book a Demo →
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-[#E5EAF0] bg-white p-7 shadow-sm md:p-9">

            <h3 className="text-2xl font-bold text-[#111827]">
              Send Us a Message
            </h3>

            <p className="mb-7 mt-2 text-[#536B89]">
              Fill in the details below and submit your inquiry.
            </p>

            {/* Success / Error Message */}
            {message && (
              <div
                role="status"
                aria-live="polite"
                className={`mb-6 flex items-start gap-3 rounded-xl border p-4 ${
                  messageType === "success"
                    ? "border-green-200 bg-green-50 text-green-700"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {messageType === "success" ? (
                  <CheckCircle2
                    size={20}
                    className="shrink-0"
                  />
                ) : (
                  <AlertCircle
                    size={20}
                    className="shrink-0"
                  />
                )}

                <span className="text-sm">
                  {message}
                </span>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Full Name *
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#536B89]"
                  />

                  <input
                    type="text"
                    name="name"
                    required
                    maxLength={100}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#E5EAF0] py-3.5 pl-11 pr-4 outline-none focus:border-[#0CA6B7]"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Email Address *
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#536B89]"
                  />

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-[#E5EAF0] py-3.5 pl-11 pr-4 outline-none focus:border-[#0CA6B7]"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#536B89]"
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full rounded-xl border border-[#E5EAF0] py-3.5 pl-11 pr-4 outline-none focus:border-[#0CA6B7]"
                  />
                </div>
              </div>

              {/* Company */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Company Name
                </label>

                <div className="relative">
                  <Building2
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#536B89]"
                  />

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Enter your company name"
                    className="w-full rounded-xl border border-[#E5EAF0] py-3.5 pl-11 pr-4 outline-none focus:border-[#0CA6B7]"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Subject *
                </label>

                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  className="w-full rounded-xl border border-[#E5EAF0] px-4 py-3.5 outline-none focus:border-[#0CA6B7]"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  required
                  rows="5"
                  maxLength={5000}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements..."
                  className="w-full resize-none rounded-xl border border-[#E5EAF0] px-4 py-3.5 outline-none focus:border-[#0CA6B7]"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="primary-btn flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                    Submitting...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-[#536B89]">
                Your information will be securely submitted to the TRAKKO team.
              </p>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;