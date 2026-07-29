"use client";
import React, { useRef, useState, useEffect } from "react";

export default function ContactForm({ isOpen, onClose }) {
  const form = useRef();
  const [submitted, setSubmitted] = useState(false);
  const [domain, setDomain] = useState("");
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setDomain(window.location.hostname);
      setPageUrl(window.location.href);
    }
  }, []);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(form.current);
    
    const payload = {
      platform: "engineeringsolutionsequipment landing",
      platformEmail: "engineeringsolutionsequipment@gmail.com",
      name: formData.get("name"),
      phone: formData.get("number"),
      email: formData.get("email"),
      product: formData.get("product"),
      place: formData.get("place"),
      message: formData.get("message"),
    };


    try {
      const response = await fetch("https://brandbnalo.com/api/form/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      console.log(response,"response");

      if (response.ok) {
        setSubmitted(true);

        setTimeout(() => {
          const whatsappNumber = "918826549585";
          const whatsappText = encodeURIComponent(
            "Hello, I want to enquire about your Testing Machines",
          );
          window.open(
            `https://wa.me/${whatsappNumber}?text=${whatsappText}`,
            "_blank",
          );
        }, 1500);

        // ✅ Close popup after a few seconds
        setTimeout(() => {
          setSubmitted(false);
          onClose();
        }, 4000);

        e.target.reset();
      } else {
        alert("Something went wrong. Please try again later.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div
        className="relative rounded-3xl shadow-2xl p-10 max-w-sm md:max-w-2xl text-white bg-cover bg-center"
        style={{ backgroundImage: "url(/form-bg.webp)" }}
      >
        {/* Close button */}
        <button
          className="absolute cursor-pointer top-4 right-4 text-white hover:text-red-500 text-xl"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-center text-white text-xl md:text-3xl font-semibold tracking-wide">
          Get In Touch With Us
        </h2>
        <div className="w-28 h-[4px] bg-blue-600 mx-auto mt-3 mb-8 rounded-full"></div>

        {/* Thank You Message */}
        {submitted && (
          <div className="bg-green-500 text-white p-4 rounded mb-4 text-center font-semibold">
            Thank you! Redirecting to WhatsApp...
          </div>
        )}

        {/* Form */}
        {!submitted && (
          <form ref={form} onSubmit={handleSubmit} className="space-y-4">
            {/* Hidden fields */}
            <input
              type="hidden"
              name="subject"
              value="New Product Enquiry from concrete testing machine website"
            />
            <input type="hidden" name="product" value="Enquiry From landing page" />
            <input type="hidden" name="domain_name" value={domain} />
            <input type="hidden" name="page_url" value={pageUrl} />
            <input
              type="hidden"
              name="site_name"
              value="concrete testing machine website"
            />

            <div>
              <input
                type="text"
                placeholder="Your Name"
                name="name"
                className="w-full p-3 rounded-md text-black text-sm  border-black border-2 bg-blue-50 focus:outline-none"
                required
              />
            </div>

            <div className="flex items-center bg-white rounded-md  border-black border-2 overflow-hidden">
              <img
                src="/flag.webp"
                alt="flag"
                className="w-6 h-4 ml-2 object-cover"
              />
              <span className="text-lg">🇮🇳</span>
              <input
                type="tel"
                name="number"
                maxLength={10}
                placeholder="081234 56789"
                className="w-full bg-blue-50 p-3 text-black text-sm focus:outline-none border-0"
                required
              />
            </div>

            <div>
              <input
                type="text"
                placeholder="Place"
                name="place"
                className="w-full p-3 rounded-md text-black text-sm border-black border-2 bg-blue-50 focus:outline-none"
                required
              />
            </div>

            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full p-3 rounded-md text-black text-sm border-black border-2 focus:outline-none bg-blue-50"
              required
            />

            <textarea
              name="message"
              placeholder="Message"
              className="w-full bg-blue-50 p-3 rounded-md text-black text-sm border-black border-2 focus:outline-none h-28 resize-none"
              required
            ></textarea>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#0077e6] to-[#005bb5] hover:opacity-90 transition rounded-md font-semibold text-white text-sm shadow-md"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
