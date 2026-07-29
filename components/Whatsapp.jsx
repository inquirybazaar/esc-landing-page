"use client";
import { FaWhatsapp, FaPhone } from "react-icons/fa";

const SocialBar = () => {
  return (
    <div className="animate-bounce fixed bottom-6 right-4 z-50 flex flex-col items-center space-y-3">
      {/* WhatsApp */}
      <a
        href="https://wa.me/918826549585"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center rounded-full bg-green-500 text-white w-14 h-14 shadow-lg hover:bg-green-600 transition-all duration-300"
      >
        <FaWhatsapp size={28} />

        {/* Tooltip on hover */}
        <span className="absolute right-16 bg-white text-green-600 px-3 py-1 rounded-md shadow-md text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap">
          Chat on WhatsApp
        </span>
      </a>

      {/* Phone Call */}
      <a
        href="tel:+918826549585"
        className="group relative flex items-center justify-center rounded-full bg-red-600 text-white w-14 h-14 shadow-lg hover:bg-red-700 transition-all duration-300"
      >
        <FaPhone size={25} />

        {/* Tooltip on hover */}
        <span className="absolute right-16 bg-white text-red-600 px-3 py-1 rounded-md shadow-md text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap">
          Call Now
        </span>
      </a>
    </div>
  );
};

export default SocialBar;
