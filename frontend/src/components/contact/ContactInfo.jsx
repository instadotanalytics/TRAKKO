import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
} from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us your questions or inquiries.",
    value: "Add your official email address",
    href: null,
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Speak with our team.",
    value: "Add your official phone number",
    href: null,
  },
  {
    icon: MapPin,
    title: "Our Location",
    description: "Find our business location.",
    value: "Add your official business address",
    href: null,
  },
  {
    icon: Clock,
    title: "Business Hours",
    description: "Get in touch during working hours.",
    value: "Add your business working hours",
    href: null,
  },
];

const ContactInfo = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#0CA6B7] font-semibold">
            Contact Information
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            We're Here to Help
          </h2>

          <p className="text-[#536B89] mt-4 leading-7">
            Reach out to our team for product information, business inquiries
            and support.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactItems.map((item) => (
            <div
              key={item.title}
              className="border border-[#E5EAF0] rounded-2xl p-7 text-center hover:shadow-lg transition"
            >
              <div className="w-14 h-14 mx-auto bg-cyan-50 rounded-xl flex items-center justify-center">
                <item.icon className="text-[#0CA6B7]" size={27} />
              </div>

              <h3 className="text-lg font-bold text-[#111827] mt-5">
                {item.title}
              </h3>

              <p className="text-sm text-[#536B89] mt-2">
                {item.description}
              </p>

              <p className="text-sm font-semibold text-[#0CA6B7] mt-4 break-words">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;