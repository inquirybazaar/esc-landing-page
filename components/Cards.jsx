import React from "react";
import Image from "next/image";

const Cards = () => {
  const cards = [
    {
      image: "/icon1.webp",
      title: "Great Support Team",
      desc: "Our dedicated team drives innovation and quality, delivering the best soil testing equipment across India.",
    },
    {
      image: "/icon2.webp",
      title: "We Are Capable",
      desc: "Innovation and technology help us build durable solutions, continuously improving based on customer feedback.",
    },
    {
      image: "/icon3.webp",
      title: "Very Affordable",
      desc: "Known for fair pricing and quality, we are a trusted New Delhi-based supplier of premium lab equipment.",
    },
  ];

  return (
    <section className="w-full px-4 md:px-6 py-12 bg-gradient-to-b from-gray-50 to-white">
      
      {/* Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        
        {cards.map((card, index) => (
          <div
            key={index}
            className="group bg-red-600 p-6 rounded-2xl shadow-sm hover:shadow-xl transition duration-300 text-center flex flex-col items-center"
          >
            
            {/* Icon */}
            <div className="w-16 h-16 flex items-center justify-center rounded-full  border mb-4 group-hover:scale-110 transition">
              <Image
                src={card.image}
                alt={card.title}
                width={40}
                height={40}
                className="object-contain"
              />
            </div>

            {/* Title */}
            <h3 className="text-lg md:text-xl font-semibold text-white mb-2">
              {card.title}
            </h3>

            {/* Description */}
            <p className="text-white text-sm md:text-base leading-relaxed">
              {card.desc}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Cards;