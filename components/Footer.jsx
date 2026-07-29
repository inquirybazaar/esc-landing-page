"use client";
import React, { useState } from "react";
import Image from "next/image";
import Form from "./Form";

const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <footer className="w-full bg-[#F9F9F9]">
      {/* Certificate Section */}

      <div className="flex flex-col gap-4 px-2  py-6 lg:flex-row lg:items-center">
        <Form/>
        <div className="w-full px-4 py-10 flex flex-col items-center justify-center text-center lg:w-1/2">
          <h2 className="text-3xl font-bold text-red-600 py-3">
            Trust Elite Certificate
          </h2>

          <Image
            onClick={() => setIsModalOpen(true)}
            src="/trust-icon.webp"
            alt="Trust Elite Certificate"
            width={120}
            height={120}
            className="cursor-pointer transition-transform hover:scale-105 py-3"
          />

          <p className="text-lg max-w-3xl text-gray-800">
            We are proud to present the TrustElite Certificate of Excellence to
            <span className="font-semibold">
              {" "}
              Engineering Solutions Equipment
            </span>
            , recognizing their commitment to exceptional customer service,
            outstanding business practices, and dedication to building trust
            with their customers.
          </p>
        </div>
      </div>

      {/* Copyright Bar */}
    <div className="bg-red-600 text-center text-white text-xs md:text-sm py-4 px-3">
        <p>
  ©{new Date().getFullYear()} Engineering Solutions Equipment. All Rights Reserved.
</p>
        <p className="mt-1">
          Developed and Managed by{" "}
          <a
            href="https://inquirybazaar.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-200 transition"
          >
            Inquiry Bazaar Pvt Ltd.
          </a>
        </p>
      </div>

      {/* Optional Modal for enlarged certificate */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
        >
          <div className="relative bg-white p-4 rounded-lg shadow-lg">
            <Image
              src="/trust-cert.webp"
              alt="Trust Elite Certificate Large"
              width={400}
              height={400}
              className="rounded-lg"
            />
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-3 text-gray-600 hover:text-red-600 text-lg font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
