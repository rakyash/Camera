import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isScrolledDown, setIsScrolledDown] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolledDown(currentScrollY > lastScrollY && currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 shadow-md ${
        isScrolledDown ? "h-16" : "h-20"
      } bg-white px-6 flex items-center justify-between`}
    >
      <div
        onClick={handleLogoClick}
        className="text-green-800 font-bold text-2xl cursor-pointer hover:opacity-90"
      >
        EVARA
      </div>
      <div className="flex justify-center flex-1">
        <div className="flex gap-8 text-gray-700 font-medium text-lg">
          <Link to="/" className="hover:text-green-800 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-green-800 transition">
            About
          </Link>
          <Link to="/work" className="hover:text-green-800 transition">
            Work
          </Link>
          <Link to="/services" className="hover:text-green-800 transition">
            Services
          </Link>
          <Link to="/contact" className="hover:text-green-800 transition">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
