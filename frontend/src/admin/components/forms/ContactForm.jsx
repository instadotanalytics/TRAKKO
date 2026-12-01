import { useState } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { submitContactForm } from "../../services/contactService";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  subject: "",
  message: "",
};

const ContactForm = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);

      await submitContactForm({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        company: form.company.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });

      setSuccess(
        "Thank you! Your enquiry has been submitted successfully."
      );

      setForm(initialForm);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full h-12 px-4 rounded-xl border border-[#E5EAF0] bg-white text-[#111827] outline-none transition focus:border-[#0CA6B7] focus:ring-4 focus:ring-cyan-50";

  const labelClass =
    "block text-sm font-semibold text-[#111827] mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>
            Full Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className={inputClass}
            maxLength={100}
            required
          />
        </div>

        <div>
          <label className={labelClass}>
            Email Address <span className="text-red-500">*</span>
          </label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className={inputClass}
            maxLength={254}
            required
          />
        </div>

        <div>
          <label className={labelClass}>Phone Number</label>

          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            className={inputClass}
            maxLength={20}
          />
        </div>

        <div>
          <label className={labelClass}>Company Name</label>

          <input
            type="text"
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="Your company"
            className={inputClass}
            maxLength={150}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Subject</label>

        <input
          type="text"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          placeholder="How can we help you?"
          className={inputClass}
          maxLength={150}
        />
      </div>

      <div>
        <label className={labelClass}>
          Your Message <span className="text-red-500">*</span>
        </label>

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your requirements..."
          rows={5}
          maxLength={5000}
          required
          className="w-full p-4 rounded-xl border border-[#E5EAF0] bg-white text-[#111827] outline-none transition focus:border-[#0CA6B7] focus:ring-4 focus:ring-cyan-50 resize-none"
        />

        <p className="text-xs text-[#8A9BB0] text-right mt-1">
          {form.message.length}/5000
        </p>
      </div>

      {error && (
        <div className="flex gap-2 items-start p-3 rounded-lg bg-red-50 border border-red-100 text-red-600 text-sm">
          <AlertCircle size={18} className="shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div className="flex gap-2 items-start p-3 rounded-lg bg-green-50 border border-green-100 text-green-700 text-sm">
          <CheckCircle2 size={18} className="shrink-0" />
          {success}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto min-w-48 h-12 px-7 rounded-xl bg-[#0CA6B7] hover:bg-[#0993A3] text-white font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <Loader2 size={19} className="animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            Send Message
            <Send size={17} />
          </>
        )}
      </button>
    </form>
  );
};

export default ContactForm;