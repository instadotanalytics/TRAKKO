import { MapPin } from "lucide-react";

const ContactMap = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-10">
          <span className="text-[#0CA6B7] font-semibold">
            Find Us
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mt-3">
            Our Location
          </h2>

          <p className="text-[#536B89] mt-4">
            Add TRAKKO's official office location to display the map here.
          </p>
        </div>

        <div className="bg-[#F7FAFC] border border-[#E5EAF0] rounded-3xl min-h-[300px] flex items-center justify-center text-center p-8">
          <div>
            <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center mx-auto">
              <MapPin size={32} className="text-[#0CA6B7]" />
            </div>

            <h3 className="text-xl font-bold text-[#111827] mt-5">
              TRAKKO Office Location
            </h3>

            <p className="text-[#536B89] mt-2">
              Official address and Google Maps integration will be added here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMap;