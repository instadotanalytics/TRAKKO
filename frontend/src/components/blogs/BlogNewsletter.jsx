import { useState } from "react";
import { Mail, ArrowRight } from "lucide-react";

const BlogNewsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Newsletter backend integration is pending.");

    setEmail("");
  };

  return (
    <section className="section-padding bg-[#F7FAFC]">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto bg-white border border-[#E5EAF0] rounded-3xl p-8 md:p-12 text-center">
          <div className="w-14 h-14 bg-cyan-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <Mail className="text-[#0CA6B7]" size={27} />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827]">
            Stay Updated With TRAKKO
          </h2>

          <p className="text-[#536B89] mt-4 leading-7 max-w-xl mx-auto">
            Get useful insights about HR management, workforce technology and
            employee management.
          </p>

          <form
            onSubmit={handleSubmit}
            className="max-w-xl mx-auto flex flex-col sm:flex-row gap-3 mt-8"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-5 py-3.5 rounded-xl border border-[#E5EAF0] outline-none focus:border-[#0CA6B7]"
            />

            <button
              type="submit"
              className="primary-btn inline-flex items-center justify-center gap-2"
            >
              Subscribe <ArrowRight size={18} />
            </button>
          </form>

          <p className="text-xs text-[#536B89] mt-4">
            Newsletter subscription backend integration is pending.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BlogNewsletter;