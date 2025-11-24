import React from "react";

const brands = [
  { name: "Jean Paul Gaultier" },
  { name: "Dior" },
  { name: "Calvin Klein" },
  { name: "Chanel" },
];

export default function TopBrands() {
  return (
    <section className="bg-white py-20 fade-in">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-center text-3xl font-semibold mb-12 text-pink-500">
          Top Perfume Brands
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 max-w-3xl mx-auto">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="text-center cursor-pointer transition-transform duration-300 hover:-translate-y-2"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl mx-auto mb-4 transition-shadow duration-300 hover:shadow-lg"></div>
              <p className="text-sm text-gray-600">{brand.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
