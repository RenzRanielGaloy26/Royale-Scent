import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

export default function AboutUs() {
  const navigate = useNavigate();

  const coreValues = [
    { icon: "✨", title: "Quality", desc: "Only authentic, premium fragrances from trusted luxury brands" },
    { icon: "🎯", title: "Excellence", desc: "Exceptional service and attention to every detail" },
    { icon: "💎", title: "Luxury", desc: "Bringing sophistication and elegance to every experience" },
    { icon: "🤝", title: "Trust", desc: "Building lasting relationships with transparency and integrity" },
  ];

  const teamMembers = [
    { name: "Mary Jane Castro", role: "UI Designer & Frontend Developer", desc: "Crafting beautiful and intuitive user interfaces..." },
    { name: "Kurt Ruzzel Eugenio", role: "UI/IA Specialist", desc: "Designing seamless user experiences..." },
    { name: "Trixcee Ballebas", role: "Documentation Specialist", desc: "Ensuring clarity and precision in documentation..." },
    { name: "Renz Raniel Galoy", role: "Backend Developer", desc: "Building robust and secure systems..." },
    { name: "Jaypee Tenorio", role: "Backend Developer", desc: "Creating efficient server-side solutions..." },
  ];

  return (
    <div className="bg-gray-50 font-sans text-[#1E1C36]">
      <Header />

      {/* Hero Section */}
      <section className="relative text-center text-[#1E1C36] py-24 px-6 mt-4">
        <h1 className="text-4xl md:text-5xl font-light mb-6">About Royale Scent</h1>
        <p className="text-lg md:text-xl mb-6 opacity-90">
          Crafting timeless fragrances that capture the essence of elegance and sophistication. Every bottle tells a story, every scent creates a memory.
        </p>
        <a
          href="#story"
          className="inline-block bg-white text-[#1E1C36] px-8 py-3 rounded-full text-2xl font-semibold hover:shadow-lg transition mt-8"
        >
          Explore Our Story
        </a>
      </section>

      <main className="max-w-6xl mx-auto px-6 py-16 space-y-16 -mt-25">
        <span className="inline-block bg-gray-100 text-[#1E1C36] px-4 py-1 rounded-full uppercase text-2xl font-semibold ">
          Our Journey
        </span>

        {/* Story Section */}
        <section id="story" className="bg-white p-10 rounded-xl shadow-md space-y-6">
          <h2 className="text-3xl text-[#2b2d42] font-light">The Royale Scent Story</h2>
          <div className="space-y-4 text-gray-600">
            <p>Founded with a passion for luxury and refinement, Royale Scent has been delivering exceptional fragrances that embody elegance and class...</p>
            <p>Our curated collection features the world's finest perfumes, from timeless classics to contemporary masterpieces...</p>
            <p>At Royale Scent, we're committed to making luxury accessible, providing our customers with genuine products...</p>
          </div>
        </section>

        {/* Core Values */}
        <section className="space-y-8">
          <span className="inline-block bg-gray-100 text-[#1E1C36] px-4 py-1 rounded-full uppercase text-2xl font-semibold">What We Stand For</span>
          <h2 className="text-3xl text-center text-[#1E1C36] font-light">Our Core Values</h2>
          <div className="grid md:grid-cols-4 gap-6 mt-6">
            {coreValues.map((value) => (
              <div key={value.title} className="bg-white p-6 rounded-xl shadow-md text-center hover:translate-y-[-5px] hover:shadow-lg transition">
                <div className="text-4xl mb-2">{value.icon}</div>
                <h3 className="text-xl text-[#1E1C36] font-semibold mb-1">{value.title}</h3>
                <p className="text-gray-500">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="space-y-8">
          <span className="inline-block bg-gray-100 text-[#2b2d42] px-4 py-1 rounded-full uppercase text-2xl font-semibold">Meet The Team</span>
          <h2 className="text-3xl text-center text-[#2b2d42] font-light">Our Development Team</h2>
          
          {/* First 3 members */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6 justify-center auto-rows-auto">
            {teamMembers.slice(0, 3).map((member) => (
              <div
                key={member.name}
                className="bg-white p-6 rounded-xl shadow-md text-center hover:translate-y-[-5px] hover:shadow-lg transition w-full max-w-sm"
              >
                <h3 className="text-xl text-[#2b2d42] font-semibold mb-1">{member.name}</h3>
                <p className="text-[#8d99ae] font-medium mb-2">{member.role}</p>
                <p className="text-gray-500">{member.desc}</p>
              </div>
            ))}
          </div>

          {/* Last 2 members centered */}
          <div className="flex justify-center items-center gap-6 mt-6">
            {teamMembers.slice(3).map((member) => (
              <div
                key={member.name}
                className="bg-white p-6 rounded-xl shadow-md text-center hover:translate-y-[-5px] hover:shadow-lg transition w-72"
              >
                <h3 className="text-xl text-[#2b2d42] font-semibold mb-1">{member.name}</h3>
                <p className="text-[#8d99ae] font-medium mb-2">{member.role}</p>
                <p className="text-gray-500">{member.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#1E1C36] text-white rounded-xl py-16 text-center">
          <h2 className="text-3xl mb-4 font-light">Ready to Find Your Signature Scent?</h2>
          <p className="text-lg mb-6 opacity-90">Explore our curated collection of premium fragrances</p>
          <button
            onClick={() => navigate("/Women-Fragrance")}
            className="mx-auto block bg-white text-[#2b2d42] px-8 py-3 rounded-full font-semibold hover:shadow-lg transition"
          >
            Shop Now
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
}
