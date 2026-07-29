"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

export default function CertificateSlider() {
  const images = [
    "/cert1.webp",
    "/cert2.webp",
    "/cert3.webp",
    "/cert4.webp",
    "/cert5.webp",
  ];

  return (
    <section className="bg-[#fdf3ef] w-full py-12">
      <div className="max-w-6xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-8">
          <p className="text-red-600 uppercase text-xs md:text-sm tracking-widest font-semibold">
            Our Awards
          </p>
          <h2 className="text-gray-900 font-bold text-2xl md:text-4xl mt-2">
            Certificates
          </h2>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={16}
          slidesPerView={3}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              
              <div className="bg-white rounded-xl shadow-md h-[600px] md:h-[620px] flex items-center justify-center overflow-hidden group">
                
                <Image
                  src={src}
                  alt={`Certificate ${index + 1}`}
                  width={400}
                  height={300}
                  className="object-cover w-full h-full md:p-2  transition-transform duration-300 group-hover:scale-105"
                />
              
              </div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}