import { MessageCircle, Phone, MapPin, CheckCircle } from "lucide-react";

export const Form = () => {
  const phone = "919334167296";

  const message = encodeURIComponent(
    "Hi Jynetra, I am interested in your software and website development services. Please share details."
  );

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center py-20 px-6">
      <div className="max-w-5xl w-full bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-[#111827]/5">

        {/* Left Side */}
        <div className="md:w-2/5 bg-[#111827] p-10 md:p-14 text-white flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-extrabold mb-6">
              Let's build something{" "}
              <span className="text-[#2563EB]">great.</span>
            </h2>

            <p className="text-gray-400 mb-10 text-lg">
              Have a project in mind? Connect with our team directly on
              WhatsApp and let's discuss your business requirements.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-[#2563EB]">
                  <Phone size={20} />
                </div>
                <span className="text-gray-300">+91 9334167296</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-[#2563EB]">
                  <MapPin size={20} />
                </div>
                <span className="text-gray-300">Bihar, India</span>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex items-center gap-2 text-[#F97316] font-bold">
            <CheckCircle size={18} />
            <span className="text-sm tracking-widest uppercase">
              Trusted Service
            </span>
          </div>
        </div>

        {/* Right Side */}
        <div className="md:w-3/5 p-10 md:p-14 flex flex-col justify-center items-center text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <MessageCircle size={40} className="text-green-600" />
          </div>

          <h2 className="text-3xl font-extrabold text-[#111827] mb-4">
            Let's Talk About Your Project
          </h2>

          <p className="text-gray-500 text-lg mb-8 max-w-md">
            Get in touch with us directly on WhatsApp. Tell us about your
            project and we will help you find the right solution.
          </p>

          <a
            href={`https://wa.me/${phone}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full max-w-sm py-4 rounded-xl font-extrabold text-white flex items-center justify-center gap-3 transition-all shadow-lg bg-green-600 hover:bg-green-700 hover:-translate-y-1"
          >
            <MessageCircle size={22} />
            Chat on WhatsApp
          </a>

          <p className="text-center text-xs text-gray-400 font-medium mt-6">
            Direct communication. Quick response. Better solutions.
          </p>
        </div>
      </div>
    </div>
  );
};