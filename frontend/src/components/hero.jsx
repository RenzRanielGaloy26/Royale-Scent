import React from "react";
import perfumeImg from "../assets/pexels-didsss-1190829.jpg";
import Header from "./Header";

import bgImage from "../assets/pexels-didsss-1190829.jpg";

export default function Hero() {
  return (
    <div className="bg-white min-h-screen">
       <Header />
      <section
        className="pt-32 h-[900px] w-full bg-cover bg-center bg-no-repeat relative flex items-center"
        style={{
          backgroundImage:  `url(${bgImage})`,
        }}
      >
        {/* overlay optional */}
        <div className="absolute inset-0 bg-white/20"></div>

        <div className="relative max-w-7xl mx-auto w-full grid md:grid-cols-2 px-6">
          {/* EMPTY LEFT SIDE — para hindi matabunan ang picture */}
          <div></div>

          {/* TEXT RIGHT SIDE */}
          <div className="flex flex-col justify-center text-right">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Elevate Your Spirit with <br /> Victory Scented <br /> Fragrances!
            </h2>

            <p className="mt-4 text-gray-800 text-lg">
              Shop now and embrace the sweet smell of victory with Local Face.
            </p>

            <div className="mt-6 flex justify-end">
              <button className="px-6 py-3 bg-gray-900 text-white rounded-lg shadow hover:bg-gray-800 transition">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </section>
     </div>
  );
}
