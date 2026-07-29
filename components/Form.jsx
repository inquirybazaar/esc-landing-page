"use client";

import React, { useRef, useEffect, useState } from "react";

const Form = () => {
  const form = useRef();
  const [submitted, setSubmitted] = useState(false);
  const [domain, setDomain] = useState("");
  const [pageUrl, setPageUrl] = useState("");

  // ✅ Capture domain and page URL when component mounts
  useEffect(() => {
    if (typeof window !== "undefined") {
      setDomain(window.location.hostname);
      setPageUrl(window.location.href);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(form.current);

    const payload = {
      platform: "engineeringsolutionsequipment Enquire form landing",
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

      console.log(response, "response");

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

        setTimeout(() => {
          setSubmitted(false);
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
    <div className="md:flex md:items-center md:justify-center lg:w-1/2">
      <div
        className="relative mb-5 rounded-3xl shadow-2xl p-6 max-w-sm md:max-w-2xl text-white bg-cover bg-center "
        style={{ backgroundImage: "url(/form-bg.webp)" }}
      >
        <h2 className="text-center text-white mb-4 text-2xl font-semibold tracking-wide">
          Enquire Now
        </h2>

        {/* Thank You Message */}
        {submitted && (
          <div className="bg-green-500 text-white p-4 rounded mb-4 text-center font-semibold">
            Thank you! Redirecting to WhatsApp...
          </div>
        )}

        {!submitted && (
          <form ref={form} onSubmit={handleSubmit} className="space-y-2">
            {/* Hidden Fields */}
            <input type="hidden" name="subject" value="New Product Enquiry" />
            <input type="hidden" name="product" value="Enquiry From Website" />
            <input
              type="hidden"
              name="site_name"
              value="Promozione Branding Website"
            />

            {/* ✅ Domain and Page URL */}
            <input type="hidden" name="domain_name" value={domain} />
            <input type="hidden" name="page_url" value={pageUrl} />

            <div>
              <input
                type="text"
                placeholder="Your Name"
                name="name"
                className="w-full p-2 rounded-md text-black text-sm border-2 border-black focus:outline-none bg-blue-50"
                required
              />
            </div>

            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full p-2 rounded-md text-black text-sm border-2 border-black focus:outline-none bg-blue-50"
              required
            />

            <div className="flex items-center bg-blue-50 rounded-md border-2 border-black overflow-hidden">
              <span className="px-3 text-lg">🇮🇳</span>
              <input
                type="tel"
                name="number"
                minLength={10}
                maxLength={10}
                placeholder="081234 56789"
                className="w-full bg-blue-50 p-2 text-black text-sm focus:outline-none"
                required
              />
            </div>

            <input
              type="text"
              name="place"
              placeholder="Place"
              className="w-full p-2 rounded-md text-black text-sm border-2 border-black focus:outline-none bg-blue-50"
              required
            />

            <textarea
              name="message"
              placeholder="Message"
              className="w-full bg-blue-50 p-2 rounded-md text-black text-sm border-2 border-black focus:outline-none h-28 resize-none"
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
};

export default Form;
