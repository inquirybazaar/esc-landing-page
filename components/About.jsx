import React from "react";
import Image from "next/image";

const About = () => {
  return (
<section className="w-full px-4 md:px-6 py-12 bg-white">
  <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
    
    {/* Image */}
    <div className="w-full md:w-1/2 flex justify-center">
      <div className="overflow-hidden rounded-xl shadow-md group">
        <Image
          src="/about.webp"
          alt="Engineering Solutions Equipment"
          width={500}
          height={500}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </div>

    {/* Content */}
    <div className="w-full md:w-1/2 text-center md:text-left">
      
      {/* Tag */}
      <p className="text-red-600 uppercase text-xs md:text-sm tracking-widest font-semibold mb-2">
        About Our Company
      </p>

      {/* Title */}
      <h2 className="text-gray-900 text-2xl md:text-4xl font-bold leading-tight mb-4">
        Engineering Solutions Equipment
      </h2>

      {/* Description */}
      <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-5">
        Trusted since 2017, Engineering Solutions Equipment is India’s top
        choice for reliable and affordable soil, cement, and concrete testing
        machines. Delivered across Delhi NCR &amp; India — built for accuracy,
        made for results.
      </p>

      <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6 hidden lg:block">
        Our mission is to deliver quality, durability, and accuracy at
        competitive prices. With a strong focus on customer satisfaction and
        technical excellence, we supply reliable testing solutions across
        Delhi NCR and pan-India, ensuring every project is built on a
        foundation of precise data and robust engineering.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start">
        
        <button className="bg-red-600 text-white px-5 py-2.5 rounded-md text-sm md:text-base font-medium hover:bg-red-700 transition">
          Get Quote
        </button>

        <a
          href="https://wa.me/918826549585?text=Hello!%20I%20want%20to%20know%20more%20about%20your%20products."
          target="_blank"
          className="border border-green-600 text-green-600 px-5 py-2.5 rounded-md text-sm md:text-base font-medium hover:bg-green-600 hover:text-white transition"
        >
          WhatsApp Us
        </a>
      </div>
    </div>
  </div>
</section>
  );
};

export default About;
