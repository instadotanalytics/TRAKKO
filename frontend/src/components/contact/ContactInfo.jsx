import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us your questions or inquiries.",
    value: "hello@trakko.com",
    href: "mailto:hello@trakko.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Speak with our team.",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: MapPin,
    title: "Our Location",
    description: "Find our business location.",
    value: "123 Innovation Way, Tech City",
    href: null,
  },
  {
    icon: Clock,
    title: "Business Hours",
    description: "Get in touch during working hours.",
    value: "Mon - Fri: 9AM - 6PM",
    href: null,
  },
];

const ContactInfo = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7FAFC] py-16 sm:py-24">
      {/* Background Decorative Elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-[#0CA6B7]/10 blur-[100px]"
      />

      <div className="container-custom relative z-10">
        
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0CA6B7] shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0CA6B7]/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0CA6B7]" />
            </span>
            Contact Information
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            We're Here to Help
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#536B89] sm:text-base">
            Reach out to our team for product information, business inquiries, and support.
          </p>
        </div>

        {/* Compact Floating Cards Grid */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactItems.map((item) => (
            <div
              key={item.title}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.05)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#BCE9EC] hover:shadow-[0_20px_40px_-16px_rgba(12,166,183,0.3)] sm:p-6"
            >
              {/* Decorative Corner Gradient Line */}
              <div className="absolute right-0 top-0 h-16 w-16 overflow-hidden rounded-tr-2xl">
                <div className="absolute -right-8 -top-8 h-16 w-16 rotate-45 bg-gradient-to-br from-[#0CA6B7]/20 to-transparent transition-transform duration-500 group-hover:scale-150" />
              </div>

              {/* Icon */}
              <div className="relative z-10 mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7FAFC] text-[#0CA6B7] ring-1 ring-[#E5EAF0] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#0CA6B7] group-hover:text-white group-hover:ring-[#0CA6B7] group-hover:shadow-[0_8px_16px_-8px_rgba(12,166,183,0.6)]">
                <item.icon size={20} className="transition-transform duration-500 group-hover:-rotate-6" />
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-1 flex-col">
                <h3 className="text-base font-bold text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] leading-5 text-[#536B89]">
                  {item.description}
                </p>

                {/* Value / Link */}
                <div className="mt-auto pt-4">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0CA6B7] transition-colors hover:text-[#0B93A2]"
                    >
                      {item.value}
                      <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <p className="text-[13px] font-semibold text-[#0CA6B7] break-words">
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;