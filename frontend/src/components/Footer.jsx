import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#1E1C36] text-white pt-16 pb-8 mt-20">
      <div className="max-w-6xl mx-auto px-4">

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16 mb-12">

          {/* About Section */}
          <div>
            <h3 className="font-semibold mb-6 text-white">About Royale Scent</h3>
            <p className="text-[#b8b8b8] leading-relaxed text-[15px]">
              Your premier destination for authentic luxury fragrances. We
              offer a curated selection of world-class perfumes at affordable
              prices, bringing elegance and sophistication to your everyday
              life.
            </p>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="font-semibold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-[#b8b8b8] text-[15px]">
                <i className="fas fa-map-marker-alt text-white mr-3 mt-[3px] text-[16px] w-5"></i>
                <span>
                  123 Bldg., Street No.1
                  <br /> Manila, Philippines
                </span>
              </li>

              <li className="flex items-start text-[#b8b8b8] text-[15px]">
                <i className="fas fa-phone text-white mr-3 mt-[3px] text-[16px] w-5"></i>
                <span>+63 123 456 7890</span>
              </li>

              <li className="flex items-start text-[#b8b8b8] text-[15px]">
                <i className="fas fa-envelope text-white mr-3 mt-[3px] text-[16px] w-5"></i>
                <span>info@royalescent.com</span>
              </li>

              <li className="flex items-start text-[#b8b8b8] text-[15px]">
                <i className="fas fa-clock text-white mr-3 mt-[3px] text-[16px] w-5"></i>
                <span>Mon - Sat: 9:00 AM - 8:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <a className="text-[#b8b8b8] text-[15px] hover:text-white" href="#">
                  Home
                </a>
              </li>
              <li>
                <a className="text-[#b8b8b8] text-[15px] hover:text-white" href="#">
                  Shop
                </a>
              </li>
              <li>
                <a className="text-[#b8b8b8] text-[15px] hover:text-white" href="#">
                  About Us
                </a>
              </li>
              <li>
                <a className="text-[#b8b8b8] text-[15px] hover:text-white" href="#">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold mb-6 text-white">Follow Us</h4>
            <p className="text-[15px] text-[#b8b8b8] leading-relaxed mb-6">
              Stay connected and get the latest updates on new arrivals and
              exclusive offers.
            </p>

            <div className="flex gap-4 mb-8">
              <a className="w-[45px] h-[45px] bg-[rgba(115,103,240,0.8)] rounded-full flex items-center justify-center text-white text-[18px]" href="#">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a className="w-[45px] h-[45px] bg-[rgba(115,103,240,0.8)] rounded-full flex items-center justify-center text-white text-[18px]" href="#">
                <i className="fab fa-instagram"></i>
              </a>
              <a className="w-[45px] h-[45px] bg-[rgba(115,103,240,0.8)] rounded-full flex items-center justify-center text-white text-[18px]" href="#">
                <i className="fab fa-twitter"></i>
              </a>
              <a className="w-[45px] h-[45px] bg-[rgba(115,103,240,0.8)] rounded-full flex items-center justify-center text-white text-[18px]" href="#">
                <i className="fab fa-youtube"></i>
              </a>
              <a className="w-[45px] h-[45px] bg-[rgba(115,103,240,0.8)] rounded-full flex items-center justify-center text-white text-[18px]" href="#">
                <i className="fab fa-tiktok"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-[#8a8a8a] text-[14px] m-0">
            © 2025 Royale Scent. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
