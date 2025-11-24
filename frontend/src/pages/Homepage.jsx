import React, { useEffect } from "react";
import Hero from "../components/hero";
import TopBrands from "../components/TopBrands";
import PerfumesBanner from "../components/perfumesBanner";
import WomenPerfume from "../components/womenPerfumes";
import MenPerfume from "../components/menPefumes";
import Footer from "../components/Footer";

export default function Homepage() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");
    elements.forEach((el, i) => {
      setTimeout(() => el.classList.add("animate-fadeIn"), i * 150);
    });
  }, []);

  return (
    <div className="bg-gray-50">
      <Hero />
      <TopBrands />
      <PerfumesBanner />
      <WomenPerfume />
      <MenPerfume />
      <Footer />
    </div>
  );
}
