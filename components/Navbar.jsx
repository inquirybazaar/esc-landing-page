"use client";

import React, { useState } from "react";
import Image from "next/image";
import Form2 from "./Form2";

const Navbar = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <section className="w-full flex items-center justify-between px-3 md:px-6 py-2 bg-white shadow-sm sticky top-0 z-50">
        
        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="/loho.webp"
            width={50}
            height={50}
            alt="Company Logo"
            className="w-10 h-10 md:w-14 md:h-14 object-contain"
          />
           <p className="text-red-700 text-[10px] md:text-lg font-bold ml-3 mt-1">
        GSTIN - 07FTCPS2001D1Z6
      </p>
        </div>

       

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          
          {/* WhatsApp */}
          <a
            href="https://wa.me/918826549585"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/whatsapp-button.webp"
              width={120}
              height={40}
              alt="WhatsApp Contact"
              className="h-10 w-auto md:h-12 cursor-pointer"
            />
          </a>

          {/* Get Quote */}
          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-red-600 text-white text-xs md:text-sm font-semibold px-3 md:px-4 py-2 rounded-md hover:bg-red-700 transition"
          >
            Get Quote
          </button>
        </div>
      </section>

      {/* GST */}
      

      {/* Form Modal */}
      {isFormOpen && (
        <Form2 isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
      )}
    </>
  );
};

export default Navbar;