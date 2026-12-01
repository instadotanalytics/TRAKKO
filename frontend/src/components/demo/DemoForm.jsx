import { useState } from "react";
import {
  Send,
  CalendarDays,
  User,
  Mail,
  Phone,
  Building2,
} from "lucide-react";

import { submitDemoRequest } from "../../services/demoService";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  industry: "",
  employees: "",
  date: "",
  time: "",
  message: "",
};

const DemoForm = () => {
  const [formData, setFormData] = useState(initialForm);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setStatus({
      type: "",
      message: "",
    });
  };

  // ======================================
  // SUBMIT DEMO REQUEST
  // ======================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    try {
      setLoading(true);

      setStatus({
        type: "",
        message: "",
      });

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        company: formData.company.trim(),
        industry: formData.industry,
        employees: formData.employees,
        date: formData.date,
        time: formData.time,
        message: formData.message.trim(),
      };

      const response = await submitDemoRequest(payload);

      if (!response.success) {
        throw new Error(
          response.message || "Unable to submit demo request."
        );
      }

      setStatus({
        type: "success",
        message:
          response.message ||
          "Your demo request has been submitted successfully. Our team will contact you soon.",
      });

      setFormData(initialForm);

    } catch (error) {
      console.error("Demo Request Error:", error);

      setStatus({
        type: "error",
        message:
          error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again.",
      });

    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-[#E5EAF0] rounded-xl py-3.5 px-4 outline-none focus:border-[#0CA6B7] transition";

  const labelClass =
    "block text-sm font-semibold text-[#111827] mb-2";

  return (
    <section id="demo-form" className="section-padding bg-[#F7FAFC]">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* LEFT CONTENT */}

          <div className="lg:sticky lg:top-28">

            <span className="text-[#0CA6B7] font-semibold">
              Request Your Demo
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3 leading-tight">
              Let's Understand Your Business Requirements
            </h2>

            <p className="text-[#536B89] leading-8 mt-5">
              Share some information about your organization and workforce.
              This will help the TRAKKO team understand what you are looking
              for.
            </p>

            <div className="space-y-5 mt-9">
              {[
                "Tell us about your organization",
                "Share your workforce requirements",
                "Choose a preferred demo date and time",
                "Discuss relevant product capabilities",
              ].map((item, index) => (
                <div key={item} className="flex items-center gap-4">

                  <div className="w-9 h-9 shrink-0 rounded-full bg-cyan-100 flex items-center justify-center text-[#0CA6B7] font-bold">
                    {index + 1}
                  </div>

                  <span className="text-[#536B89]">
                    {item}
                  </span>

                </div>
              ))}
            </div>
          </div>

          {/* FORM */}

          <div className="bg-white border border-[#E5EAF0] rounded-3xl p-7 md:p-9 shadow-sm">

            <div className="mb-7">

              <div className="w-14 h-14 rounded-xl bg-cyan-50 flex items-center justify-center">
                <CalendarDays
                  size={28}
                  className="text-[#0CA6B7]"
                />
              </div>

              <h3 className="text-2xl font-bold text-[#111827] mt-5">
                Book Your Product Demo
              </h3>

              <p className="text-[#536B89] mt-2">
                Fill in the form below.
              </p>

            </div>

            {/* SUCCESS / ERROR MESSAGE */}

            {status.message && (
              <div
                role="alert"
                className={`p-4 rounded-xl mb-6 text-sm ${
                  status.type === "success"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* NAME */}

              <div>
                <label className={labelClass}>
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
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              {/* EMAIL */}

              <div>
                <label className={labelClass}>
                  Business Email *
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
                    placeholder="Enter your business email"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              {/* PHONE */}

              <div>
                <label className={labelClass}>
                  Phone Number *
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#536B89]"
                  />

                  <input
                    type="tel"
                    name="phone"
                    required
                    maxLength={20}
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              {/* COMPANY */}

              <div>
                <label className={labelClass}>
                  Company Name *
                </label>

                <div className="relative">
                  <Building2
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#536B89]"
                  />

                  <input
                    type="text"
                    name="company"
                    required
                    maxLength={150}
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Enter your company name"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              {/* INDUSTRY */}

              <div>
                <label className={labelClass}>
                  Industry *
                </label>

                <select
                  name="industry"
                  required
                  value={formData.industry}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">
                    Select your industry
                  </option>

                  <option value="IT & Technology">IT & Technology</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Retail">Retail</option>
                  <option value="Logistics">Logistics</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Education">Education</option>
                  <option value="Hospitality">Hospitality</option>
                  <option value="Corporate">Corporate</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* EMPLOYEES */}

              <div>
                <label className={labelClass}>
                  Number of Employees *
                </label>

                <select
                  name="employees"
                  required
                  value={formData.employees}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">
                    Select employee count
                  </option>

                  <option value="1-10">1 - 10</option>
                  <option value="11-50">11 - 50</option>
                  <option value="51-100">51 - 100</option>
                  <option value="101-250">101 - 250</option>
                  <option value="251-500">251 - 500</option>
                  <option value="501-1000">501 - 1000</option>
                  <option value="1000+">1000+</option>
                </select>
              </div>

              {/* PREFERRED DATE */}

              <div>
                <label className={labelClass}>
                  Preferred Demo Date
                </label>

                <input
                  type="date"
                  name="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  value={formData.date}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* PREFERRED TIME */}

              <div>
                <label className={labelClass}>
                  Preferred Time
                </label>

                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">
                    Select preferred time
                  </option>

                  <option value="Morning">Morning</option>
                  <option value="Afternoon">Afternoon</option>
                  <option value="Evening">Evening</option>
                </select>
              </div>

              {/* MESSAGE */}

              <div>
                <label className={labelClass}>
                  Additional Requirements
                </label>

                <textarea
                  name="message"
                  rows="4"
                  maxLength={3000}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your workforce requirements..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="primary-btn w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  "Submitting..."
                ) : (
                  <>
                    Request Demo
                    <Send size={18} />
                  </>
                )}
              </button>

              <p className="text-xs text-[#536B89] text-center leading-6">
                By submitting this form, you agree to be contacted regarding
                your demo request.
              </p>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoForm;