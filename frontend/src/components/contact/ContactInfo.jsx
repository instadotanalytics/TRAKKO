import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    title: "Email Us",
    value: "hello@trakko.com",
    href: "mailto:hello@trakko.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: "123 Innovation Way, Tech City",
    href: null,
  },
  {
    icon: Clock,
    title: "Business Hours",
    value: "Mon - Fri: 9AM - 6PM",
    href: null,
  },
];

const ContactInfo = () => {
  return (
    /* Plain background, no patterns or effects */
    <section className="bg-[#F8FAFC] py-10 sm:py-16">
      <div className="container-custom">
        
        {/* Header */}
        <div className="mb-8 flex flex-col items-center justify-between gap-4 border-b border-[#E5EAF0] pb-5 sm:mb-12 sm:flex-row sm:items-end sm:pb-6">
          <div className="text-center sm:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0CA6B7] shadow-sm sm:py-1.5 sm:text-[11px]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0CA6B7]/60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
              </span>
              Get in Touch
            </span>
            <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#111827] sm:mt-3 sm:text-3xl">
              We're Here to Help
            </h2>
            <p className="mt-1 text-xs text-[#536B89] sm:text-sm">
              Reach out to our team for product information, business inquiries, and support.
            </p>
          </div>
          
          <div className="hidden text-[#0CA6B7] opacity-50 sm:block">
            <Mail size={40} strokeWidth={1} />
          </div>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {contactItems.map((item) => (
            <div
              key={item.title}
              className="group relative flex items-center gap-4 rounded-xl border border-[#E5EAF0] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0CA6B7] hover:shadow-[0_20px_40px_-15px_rgba(12,166,183,0.2)] sm:mt-6 sm:flex-col sm:items-center sm:rounded-2xl sm:p-6 sm:pt-10"
            >
              {/* Unified Cyan Icon */}
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg shadow-sm transition-transform duration-300 group-hover:scale-110 sm:absolute sm:-top-6 sm:h-14 sm:w-14 sm:rounded-2xl sm:bg-white sm:p-1 sm:shadow-md">
                <div className="flex h-full w-full items-center justify-center rounded-lg bg-[#EAF9FA] text-[#0CA6B7] sm:rounded-xl">
                  <item.icon size={18} className="sm:size-[22px]" />
                </div>
              </div>

              {/* Text Content */}
              <div className="min-w-0 flex-1 sm:mt-2 sm:text-center">
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-[#8493A7] sm:text-sm">
                  {item.title}
                </h3>
                
                <div className="mt-0.5 sm:mt-3 sm:w-full sm:border-t sm:border-dashed sm:border-[#E5EAF0] sm:pt-4">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-1 text-[13px] font-bold text-[#111827] transition-colors hover:text-[#0CA6B7] sm:gap-1.5 sm:text-[15px]"
                    >
                      <span className="truncate">{item.value}</span>
                      <ArrowUpRight size={14} className="shrink-0 text-[#8493A7] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#0CA6B7]" />
                    </a>
                  ) : (
                    <p className="text-[13px] font-bold leading-snug text-[#111827] sm:text-[15px]">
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