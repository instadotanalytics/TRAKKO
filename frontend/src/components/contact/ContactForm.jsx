import { useState } from "react";
import { Send, User, Mail, Phone, Building2, MessageSquare } from "lucide-react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend API integration will be added later.
    console.log("Contact Form Data:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section id="contact-form" className="section-padding bg-[#F7FAFC]">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Left Content */}
          <div>
            <span className="text-[#0CA6B7] font-semibold">
              Send an Inquiry
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3 leading-tight">
              Tell Us How We Can Help Your Business
            </h2>

            <p className="text-[#536B89] leading-8 mt-5">
              Whether you want to learn more about workforce management,
              explore product features or discuss your business requirements,
              send us a message.
            </p>

            <div className="space-y-5 mt-9">
              {[
                "Get information about TRAKKO features",
                "Discuss your workforce management needs",
                "Ask about product demonstrations",
                "Connect with our business team",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-100 flex items-center justify-center text-[#0CA6B7]">
                    ✓
                  </div>

                  <span className="text-[#536B89]">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-white border border-[#E5EAF0] rounded-2xl p-6">
              <MessageSquare className="text-[#0CA6B7]" size={30} />

              <h3 className="text-xl font-bold text-[#111827] mt-4">
                Prefer a Product Demo?
              </h3>

              <p className="text-[#536B89] mt-2 leading-7">
                Explore TRAKKO and understand how its workforce management
                features work.
              </p>

              <a
                href="/book-a-demo"
                className="inline-flex items-center gap-2 text-[#0CA6B7] font-semibold mt-4"
              >
                Book a Demo →
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white border border-[#E5EAF0] rounded-3xl p-7 md:p-9 shadow-sm">
            <h3 className="text-2xl font-bold text-[#111827]">
              Send Us a Message
            </h3>

            <p className="text-[#536B89] mt-2 mb-7">
              Fill in the details below and submit your inquiry.
            </p>

            {submitted && (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-6">
                Your message has been submitted in this demo. Backend
                integration is pending.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-[#111827] mb-2">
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
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full border border-[#E5EAF0] rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-[#0CA6B7]"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-[#111827] mb-2">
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
                    className="w-full border border-[#E5EAF0] rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-[#0CA6B7]"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-[#111827] mb-2">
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
                    className="w-full border border-[#E5EAF0] rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-[#0CA6B7]"
                  />
                </div>
              </div>

              {/* Company */}
              <div>
                <label className="block text-sm font-semibold text-[#111827] mb-2">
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
                    className="w-full border border-[#E5EAF0] rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-[#0CA6B7]"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-semibold text-[#111827] mb-2">
                  Subject *
                </label>

                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  className="w-full border border-[#E5EAF0] rounded-xl py-3.5 px-4 outline-none focus:border-[#0CA6B7]"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-[#111827] mb-2">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements..."
                  className="w-full border border-[#E5EAF0] rounded-xl py-3.5 px-4 outline-none focus:border-[#0CA6B7] resize-none"
                />
              </div>

              <button
                type="submit"
                className="primary-btn w-full flex items-center justify-center gap-2"
              >
                Send Message <Send size={18} />
              </button>

              <p className="text-xs text-[#536B89] text-center">
                This is currently a frontend demo form. Messages are not
                stored or emailed yet.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;