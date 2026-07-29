'use client'

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Form2 from "@/components/Form2"
import { useState } from "react";
const Categories = () => {
  const categories = [
    {
      name: "Soil Testing Equipments",
      image: "/categories/1.webp",
    },
    {
      name: "Concrete Testing Equipments",
      image: "/categories/2.webp",
    },
    {
      name: "Aggregate Testing Equipments",
      image: "/categories/3.webp",
    },
    {
      name: "Bitumen Testing Equipments",
      image: "/categories/4.webp",
    },
  ];
    const [isFormOpen, setIsFormOpen] = useState(false);

  return (


    <>
    
    
   <section className="w-full px-4 md:px-6 py-10 bg-[#F9F9F9]">
  
  {/* Header */}
  <div className="text-center">
    <p className="text-red-600 uppercase text-xs md:text-sm tracking-widest font-semibold">
      Products Range
    </p>
    <h2 className="text-gray-900 mt-2 font-bold text-xl md:text-5xl">
      Our Categories
    </h2>
  </div>

  {/* Grid */}
  <div  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 mt-8">
    {categories.map((product, index) => (
      <div onClick={() => setIsFormOpen(true)}
        key={index}
        className="group flex flex-col items-center bg-white p-3 md:p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300"
      >
        
        {/* Image */}
        <div className="overflow-hidden rounded-lg">
          <Image
            src={product.image}
            alt={product.name}
            width={250}
            height={250}
            loading="lazy"
            className="rounded-md object-cover mb-3 transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Title */}
        <p className="text-center text-xs md:text-sm font-semibold text-gray-800">
          {product.name}
        </p>

        {/* Button */}
        <Link
          onClick={(e) =>e.stopPropagation()}
            href="https://wa.me/918826549585"
          className="mt-3 bg-red-600 text-white px-4 py-2 rounded-md text-xs md:text-sm font-medium hover:bg-red-700 transition"
        >
          Inquire Now
        </Link>
      </div>
    ))}
  </div>

  {/* CTA */}
  <div className="flex justify-center mt-8">
    <Link
      href="https://wa.me/+918826549585?text=Hello!%20I%20want%20to%20know%20more%20about%20your%20products."
      target="_blank"
      className="bg-green-600 text-white px-6 py-3 rounded-full text-sm md:text-base font-semibold hover:bg-green-700 transition shadow-md hover:shadow-lg"
    >
      Explore All Categories
    </Link>
  </div>

</section>

       {isFormOpen && (
                <Form2 isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
              )}
    </>
  );
};

export default Categories;
