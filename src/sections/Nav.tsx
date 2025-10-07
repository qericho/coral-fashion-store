import { useState } from "react";
import { Menu, X, Search, ShoppingBag, User } from "lucide-react";
import Logo from "../assets/img/logo.png";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="w-full py-5 xl:px-0 px-4 bg-bg-1 relative">
      {/* Top Navbar */}
      <div className="max-w-6xl mx-auto flex items-center justify-between border-b border-gray-200 pb-5">
        {/* Search Icon */}
        <span className="cursor-pointer hover:text-primary">
          <Search size={18} />
        </span>

        {/* Logo */}
        <div className="w-32 sm:w-40">
          <img
            className="w-full h-full object-cover"
            src={Logo}
            alt="brand-logo"
          />
        </div>

        {/* Desktop Menu */}
        <ul className="md:flex hidden items-center gap-x-6">
          <li className="flex items-center gap-1 cursor-pointer hover:text-primary transition">
            <User size={18} />
            <p>Account</p>
          </li>
          <li className="flex items-center gap-1 cursor-pointer hover:text-primary transition">
            <ShoppingBag size={18} />
            <p>Cart</p>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex items-center justify-center text-gray-700 cursor-pointer"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`z-100 md:hidden absolute top-full left-0 w-full bg-white shadow-md transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col p-4 gap-4 text-sm border-t border-gray-200">
          <li className="flex items-center gap-2 cursor-pointer hover:text-primary transition">
            <User size={18} />
            <p>Account</p>
          </li>
          <li className="flex items-center gap-2 cursor-pointer hover:text-primary transition">
            <ShoppingBag size={18} />
            <p>Cart</p>
          </li>
          <li className="cursor-pointer hover:text-primary transition">Shop</li>
          <li className="cursor-pointer hover:text-primary transition">
            About
          </li>
          <li className="cursor-pointer hover:text-primary transition">
            Contact
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Nav;
