import React from "react";
import { Facebook, Twitter, Linkedin, Instagram, ArrowUp } from "lucide-react";
import Brand_Logo from "../assets/img/logo.png";
import Cards from "../assets/img/cards.png";

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-bg-2 text-gray-800">
      <div className="max-w-6xl mx-auto py-12 px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & Description */}
        <div>
          <div className="w-32 sm:w-40 mb-4">
            <img
              className="w-full h-full object-cover"
              src={Brand_Logo}
              alt="brand-logo"
            />
          </div>
          <p className="text-sm">
            Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do
            Eiusmod Tempor Incididunt Ut Labore Et Dolore Magna Aliqua
          </p>

          {/* Social Media */}
          <ul className="flex space-x-4 mt-4">
            <li className="hover:text-blue-600 cursor-pointer">
              <Facebook size={20} />
            </li>
            <li className="hover:text-blue-400 cursor-pointer">
              <Twitter size={20} />
            </li>
            <li className="hover:text-blue-700 cursor-pointer">
              <Linkedin size={20} />
            </li>
            <li className="hover:text-pink-600 cursor-pointer">
              <Instagram size={20} />
            </li>
          </ul>
        </div>

        {/* Catalog */}
        <div>
          <h2 className="font-semibold mb-4">CATALOG</h2>
          <ul className="space-y-2 text-sm">
            {["Necklaces", "Hoodies", "Jewelry Box", "T-Shirt", "Jacket"].map(
              (item) => (
                <li
                  key={item}
                  className="hover:text-gray-900 cursor-pointer transition"
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* About Us */}
        <div>
          <h2 className="font-semibold mb-4">ABOUT US</h2>
          <ul className="space-y-2 text-sm">
            {[
              "Our Producers",
              "Sitemap",
              "FAQ",
              "About Us",
              "Terms & Conditions",
            ].map((item) => (
              <li
                key={item}
                className="hover:text-gray-900 cursor-pointer transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Customer Services */}
        <div>
          <h2 className="font-semibold mb-4">CUSTOMER SERVICES</h2>
          <ul className="space-y-2 text-sm">
            {[
              "Contact Us",
              "Track Your Order",
              "Product Care & Repair",
              "Book An Appointment",
              "Shipping & Returns",
            ].map((item) => (
              <li
                key={item}
                className="hover:text-gray-900 cursor-pointer transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-900 text-gray-200 flex flex-col md:flex-row justify-between items-center py-4 px-4 gap-y-5">
        <p className="text-sm">© 2025 Coral</p>
        <div>
          <img src={Cards} alt="cards" className="h-6" />
        </div>
        <ul className="flex items-center gap-1 cursor-pointer hover:text-white text-sm">
          <li>Scroll To Top</li>
          <li>
            <ArrowUp size={16} />
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
