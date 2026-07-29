import React from "react";

const Hero = () => {
  return (
    <section
      style={{ backgroundImage: "url(/home.webp)" }}
      className="w-full relative bg-cover bg-center mt-2 bg-no-repeat min-h-[50vh] flex flex-col pt-13 px-4  text-center lg:flex lg:items-center lg:justify-center lg:mt-0 lg:h-[90vh] md:h-[100vh]"
    >
      <h1 className="font-bold text-red-500 text-3xl leading-snug max-w-3xl lg:text-5xl lg:font-extrabold">
        Top Lab Equipments Manufacturer & Supplier in India
      </h1>

      <p className="text-red-600 font-bold mt-3 text-base lg:text-2xl">
        Concrete Testing Machines | Quick Quote in Minutes
      </p>
    </section>
  );
};

export default Hero;
