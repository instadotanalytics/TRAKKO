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
  ArrowRight,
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
        setMessage(response.message || "Your enquiry has been submitted successfully.");
        setMessageType("success");
        setFormData(initialFormData);
      } else {
        throw new Error(response.message || "Unable to submit your enquiry.");
      }
    } catch (error) {
      console.error("Contact Form Submission Error:", error.response?.data || error);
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

  const inputBaseClass =
    "w-full rounded-lg border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-[#0CA6B7] focus:ring-1 focus:ring-[#0CA6B7]";

  return (
    <section id="contact-form" className="bg-white py-16 sm:py-24">
      <div className="container-custom">
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          
          {/* Left Content */}
          <div className="flex flex-col pt-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Tell Us How We Can Help Your Business
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              Whether you want to learn more about workforce management,
              explore product features, or discuss your business requirements,
              send us a message.
            </p>

            {/* Checklist */}
            <div className="mt-8 space-y-4 border-t border-gray-100 pt-8">
              {[
                "Get information about TRAKKO features",
                "Discuss your workforce management needs",
                "Ask about product demonstrations",
                "Connect with our business team",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF9FA] text-[#0CA6B7]">
                    <CheckCircle2 size={14} strokeWidth={2.5} />
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Demo Section */}
            <div className="mt-10 rounded-xl border border-gray-200 bg-gray-50 p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-gray-200 text-[#0CA6B7]">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">
                    Prefer a Product Demo?
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    Explore TRAKKO and understand how its workforce management features work.
                  </p>
                  <a
                    href="/book-a-demo"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#0CA6B7] hover:text-[#0B93A2]"
                  >
                    Book a Demo
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Container */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 md:p-10">
            <h3 className="text-xl font-bold text-gray-900">Send Us a Message</h3>
            <p className="mt-1 text-sm text-gray-500">
              Fill in the details below and we will get back to you shortly.
            </p>

            {/* Success / Error Message */}
            {message && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-6 flex items-start gap-3 rounded-lg border p-4 ${
                  messageType === "success"
                    ? "border-green-200 bg-green-50 text-green-800"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
              >
                {messageType === "success" ? (
                  <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                )}
                <span className="text-sm font-medium">{message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              
              {/* Name & Email Grid */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      required
                      maxLength={100}
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={inputBaseClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className={inputBaseClass}
                    />
                  </div>
                </div>
              </div>

              {/* Phone & Company Grid */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className={inputBaseClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                    Company Name
                  </label>
                  <div className="relative">
                    <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Acme Inc."
                      className={inputBaseClass}
                    />
                  </div>
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className={`${inputBaseClass} pl-4`}
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Your Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  maxLength={5000}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements..."
                  className={`${inputBaseClass} resize-none pl-4`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0CA6B7] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B93A2] focus:outline-none focus:ring-2 focus:ring-[#0CA6B7] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-gray-500">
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