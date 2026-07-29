"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    text: "Their testing machines are accurate, durable, and user-friendly. ESE truly stands for reliability in engineering equipment.",
    name: "Rajesh Kumar",
    img: "/client1.webp",
  },
  {
    text: "Excellent service and quick response from the ESE team. Our lab setup was smooth and completely hassle-free.",
    name: "Anita Sharma",
    img: "/client2.webp",
  },
];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [maxHeight, setMaxHeight] = useState(0);
  const containerRef = useRef(null);

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Calculate max height to prevent layout shift
  useEffect(() => {
    if (containerRef.current) {
      const heights = Array.from(containerRef.current.children).map(
        (child) => child.scrollHeight
      );
      setMaxHeight(Math.max(...heights));
    }
  }, []);

  const current = testimonials[index];

  return (
    <section
      style={{ backgroundImage: "url(/testimonial-bg.webp)" }}
      className="relative w-full bg-cover bg-fixed bg-center py-16 text-white overflow-hidden"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative max-w-5xl mx-auto text-center px-6">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          <span className="text-white">Our </span>
          <span className="text-red-500">Testimonials</span>
        </h2>

        {/* Testimonial Container (with fixed height) */}
        <div
          ref={containerRef}
          style={{ minHeight: maxHeight || "200px" }}
          className="relative flex items-center justify-center transition-all duration-500 ease-in-out"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6 }}
              className="absolute w-full space-y-6"
            >
              <p className="italic text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
                {current.text}
              </p>

              {/* Profile */}
              <div className="flex flex-col items-center">
                <img
                  src={current.img}
                  alt={current.name}
                  className="w-16 h-16 rounded-full border-4 border-red-500 shadow-md mb-2 object-cover"
                />
                <h4 className="text-lg font-semibold">{current.name}</h4>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-6 space-x-2">
          {testimonials.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition ${
                i === index ? "bg-red-500" : "bg-gray-400"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
}
