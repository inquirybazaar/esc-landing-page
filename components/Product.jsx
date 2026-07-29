'use client'

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Form2 from "@/components/Form2"

const Product = () => {

  
     const [isFormOpen, setIsFormOpen] = useState(false);
  const products = [
    { name: "CBR Testing Machine", image: "/products/pro1.webp" },
    { name: "Marshall Stability", image: "/products/pro2.webp" },
    { name: "2000 KN Digital Compression Testing Machine", image: "/products/pro3.webp" },
    { name: "Compression Testing Machine", image: "/products/pro4.webp" },
    { name: "Triaxial Shear Test", image: "/products/pro5.webp" },
    { name: "1000 KN Compression Testing Machine", image: "/products/pro6.webp" },
  ];

  return (

    <>
    
  <section className="w-full  px-4 md:px-8 py-10 bg-[#F3F3F1]">
    <div className="max-w-6xl mx-auto">
  
  {/* Heading */}
  <div className="text-center">
    <p className="text-red-600 uppercase text-xs md:text-4xl tracking-widest font-semibold">
      Featured Products
    </p>
    <h2 className="text-gray-900 mt-2 font-bold text-xl md:text-3xl">
      Our Products
    </h2>
  </div>

  {/* Product Grid */}
  <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-8">
    {products.map((product, index) => (
      <div
       onClick={() => setIsFormOpen(true)}
        key={index}
        className="group flex flex-col items-center bg-white p-3 md:p-4 rounded-xl shadow-sm hover:shadow-xl transition duration-300"
      >
        
        {/* Image */}
        <div className="overflow-hidden rounded-lg">
          <Image
            src={product.image}
            alt={product.name}
            width={300}
            height={300}
            loading="lazy"
            className="object-cover mb-3 transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Title */}
        <p className="text-center text-sm md:text-base font-medium text-gray-800">
          {product.name}
        </p>

        {/* Button */}
        <Link
        onClick={(e)=>{e.stopPropagation()}}
           href="https://wa.me/918826549585"
          className="mt-3 bg-red-600 text-white px-4 py-2 rounded-md text-xs md:text-sm font-medium hover:bg-red-700 transition"
        >
          Inquire Now
        </Link>
      </div>
    ))}
  </div>

  {/* CTA Button */}
  <div className="flex justify-center mt-8">
    <Link
      href="https://wa.me/+918826549585?text=Hello!%20I%20want%20to%20know%20more%20about%20your%20products."
      target="_blank"
      className="bg-green-600 text-white px-6 py-3 rounded-full text-sm md:text-base font-semibold hover:bg-green-700 transition shadow-md hover:shadow-lg"
    >
      Explore All Products
    </Link>
  </div>

  </div>

</section>


        {isFormOpen && (
            <Form2 isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
          )}
    </>
  );
};

export default Product;
