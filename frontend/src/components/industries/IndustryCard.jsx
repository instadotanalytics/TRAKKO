import { ArrowUpRight } from "lucide-react";

const IndustryCard = ({ icon: Icon, title, description, features }) => {
  return (
    <div className="group bg-white border border-[#E5EAF0] rounded-2xl p-7 hover:shadow-xl hover:-translate-y-1 transition duration-300">
      <div className="w-14 h-14 bg-cyan-50 rounded-xl flex items-center justify-center mb-6">
        <Icon size={28} className="text-[#0CA6B7]" />
      </div>

      <h3 className="text-xl font-bold text-[#111827]">{title}</h3>

      <p className="text-[#536B89] mt-3 leading-7">{description}</p>

      <div className="space-y-3 mt-6">
        {features.map((feature) => (
          <div key={feature} className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#0CA6B7] rounded-full" />
            <span className="text-sm text-[#536B89]">{feature}</span>
          </div>
        ))}
      </div>

      <a
        href="/book-a-demo"
        className="inline-flex items-center gap-2 mt-7 text-[#0CA6B7] font-semibold group-hover:gap-3 transition-all"
      >
        Explore Solution <ArrowUpRight size={18} />
      </a>
    </div>
  );
};

export default IndustryCard;