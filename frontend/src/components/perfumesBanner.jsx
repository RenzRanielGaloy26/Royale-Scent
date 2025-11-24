import React from "react";

export default function PerfumesBanner() {
  return (
    <section className="bg-gradient-to-br from-[#1E1C36] to-[#1a1a3a] text-white py-20 fade-in">
      <div className="max-w-6xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-10">

          {/* TEXT SECTION */}
          <div>
            <h2 className="text-[60px] font-serif mb-2">PERFUMES</h2>
            <p className="text-[22px] mb-4">
              Available in affordable prices
            </p>
            <p className="italic text-[14px]">"CUSTOMER SATISFACTION GUARANTEED"</p>
            <p className="italic text-[14px]">"YOUR TRUST, OUR PRIORITY"</p>
          </div>

          {/* IMAGES / BOXES */}
          <div className="flex gap-5">
            {[0, 0.5, 1, 1.5].map((delay, index) => (
              <div
                key={index}
                className="w-[150px] h-[200px] rounded-xl bg-gradient-to-br from-[#4a4a6a] to-[#3a3a5a] animate-float"
                style={{ animationDelay: `${delay}s` }}
              ></div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
