import React from "react";
import { Link } from "react-router-dom";
import bgImage from "../assets/pexels-didsss-1190829.jpg"; // Make sure you have your background image

export default function LandingPage() {
  return (
    <div className="relative h-screen">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center justify-end max-w-7xl mx-auto px-8">
        <div className="text-white max-w-lg mr-20 space-y-6 text-left md:mr-0 md:text-center">
          <h1 className="text-5xl sm:text-4xl font-bold leading-tight animate-fade-in-up">
            Discover Your Signature Scent
          </h1>
          <p className="text-xl opacity-90 animate-fade-in-up animate-delay-100">
            Premium fragrances that define elegance and luxury
          </p>
          <div className="flex gap-4 animate-fade-in-up animate-delay-200 flex-col sm:flex-row sm:justify-center">
            <Link
              to="/homepage"
              className="px-8 py-3 rounded-full bg-white text-[#1E1C36] font-semibold shadow-md hover:shadow-lg transition transform hover:-translate-y-1"
            >
              Explore Collection
            </Link>
            <Link
              to="/AboutUs"
              className="px-8 py-3 rounded-full border-2 border-white font-semibold hover:bg-white hover:text-[#1E1C36] transition transform hover:-translate-y-1"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>

      {/* Tailwind Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .animate-delay-100 {
          animation-delay: 0.2s;
        }
        .animate-delay-200 {
          animation-delay: 0.4s;
        }
      `}</style>
    </div>
  );
}
