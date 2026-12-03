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
  ArrowUpRight,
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
    "w-full rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] py-2.5 pl-10 pr-3 text-sm text-[#111827] outline-none transition-all duration-300 placeholder:text-[#8493A7] focus:border-[#0CA6B7] focus:bg-white focus:ring-4 focus:ring-[#0CA6B7]/10";

  return (
    /* Reduced top padding */
    <section id="contact-form" className="bg-[#F7FAFC] pt-8 pb-16 sm:pt-10 sm:pb-24">
      <div className="container-custom">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          
          {/* Left Content */}
          <div className="flex flex-col">
            
            {/* Top Text */}
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl">
              Tell Us How We Can <br className="hidden sm:block" /> Help Your Business
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#536B89] sm:text-base">
              Whether you want to learn more about workforce management, explore product features, or discuss your business requirements, send us a message.
            </p>

            {/* Compact Checklist Pills */}
            <div className="mt-6 flex flex-col gap-2.5">
              {[
                "Get information about TRAKKO features",
                "Discuss your workforce management needs",
                "Ask about product demonstrations",
                "Connect with our business team",
              ].map((item) => (
                <div 
                  key={item} 
                  className="flex items-center gap-3 rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2.5 shadow-sm"
                >
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF9FA] text-[#0CA6B7]">
                    <CheckCircle2 size={12} strokeWidth={3} />
                  </div>
                  <span className="text-sm font-semibold text-[#334155]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Reference-Style Demo Card */}
            <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#DCE5ED] bg-[#F0FBFC] p-6">
              <div className="absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-[#0CA6B7]/5 blur-2xl" />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0CA6B7] text-white shadow-sm">
                      <MessageSquare size={20} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0CA6B7]">
                      Our Demo
                    </span>
                  </div>
                  
                  <a href="/book-a-demo" className="flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0CA6B7] shadow-sm hover:bg-[#0CA6B7] hover:text-white transition-colors">
                    Book now <ArrowUpRight size={12} />
                  </a>
                </div>

                <h3 className="mt-4 text-lg font-bold text-[#111827]">
                  Prefer a Product Demo?
                </h3>
                <p className="mt-1 text-sm leading-6 text-[#536B89]">
                  Explore TRAKKO and understand how its workforce management features work for your specific business needs.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form Container (Redesigned) */}
          <div className="rounded-3xl border border-[#E5EAF0] bg-white p-6 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.05)] sm:p-8">
            <div className="mb-6 border-b border-[#E5EAF0] pb-5">
              <h3 className="text-xl font-bold text-[#111827]">Send Us a Message</h3>
              <p className="mt-1 text-sm text-[#536B89]">Fill out the form and we'll get back to you within 24 hours.</p>
            </div>

            {/* Success / Error Message */}
            {message && (
              <div
                role="status"
                aria-live="polite"
                className={`mb-6 flex items-start gap-3 rounded-xl border p-4 ${
                  messageType === "success"
                    ? "border-green-200 bg-green-50 text-green-800"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
              >
                {messageType === "success" ? (
                  <CheckCircle2 size={20} className="shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle size={20} className="shrink-0 mt-0.5" />
                )}
                <span className="text-sm font-semibold">{message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Name & Email Grid */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#536B89]">
                    Full Name <span className="text-[#0CA6B7]">*</span>
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8493A7]" />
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
                  <label className="mb-1.5 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#536B89]">
                    Email Address <span className="text-[#0CA6B7]">*</span>
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8493A7]" />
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
                  <label className="mb-1.5 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#536B89]">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8493A7]" />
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
                  <label className="mb-1.5 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#536B89]">
                    Company Name
                  </label>
                  <div className="relative">
                    <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8493A7]" />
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
                <label className="mb-1.5 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#536B89]">
                  Subject <span className="text-[#0CA6B7]">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className={`${inputBaseClass} pl-3.5`}
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-1.5 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#536B89]">
                  Your Message <span className="text-[#0CA6B7]">*</span>
                </label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  maxLength={5000}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements..."
                  className={`${inputBaseClass} resize-none pl-3.5`}
                />
              </div>

              {/* Submit Button with Shine Effect */}
              <button
                type="submit"
                disabled={loading}
                className="group relative mt-4 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#0CA6B7] py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgba(12,166,183,0.6)] transition-all duration-300 hover:bg-[#0B93A2] hover:shadow-[0_12px_24px_-10px_rgba(12,166,183,0.8)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                
                <span className="relative flex items-center gap-2">
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-[#8493A7]">
                <CheckCircle2 size={13} className="text-[#0CA6B7]" />
                Your information is securely submitted to the TRAKKO team.
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;