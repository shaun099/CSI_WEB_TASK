// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [showMobileMenu, setshowMobileMenu] = useState(false);

  useEffect(() => {
    if (showMobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showMobileMenu]);

  return (
    <div className="absolute top-0 left-0 w-full z-100">
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent">
        <div className="flex items-center gap-3">
          <img
            src={assets.logo}
            className="w-12 h-12 md:w-16 md:h-16"
            alt="SJCET Palai Logo"
          />
          <div className="">
            <div className="text-white font-bold text-lg md:text-xl leading-tight">
              SJCET PALAI
            </div>
            <div className="text-white text-xs md:text-sm opacity-90 leading-tight">
              COMPUTER SOCIETY
            </div>
            <div className="text-white text-xs md:text-sm opacity-90 leading-tight">
              OF INDIA
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-7 text-white text-xl">
          <a
            href="#Header"
            className="cursor-pointer hover:text-gray-400 transition-colors"
          >
            Home
          </a>
          <a
            href="#About"
            className="cursor-pointer hover:text-gray-400 transition-colors"
          >
            About
          </a>
          <a
            href="#Events"
            className="cursor-pointer hover:text-gray-400 transition-colors"
          >
            Events
          </a>
          <a
            href="#Contact"
            className="cursor-pointer hover:text-gray-400 transition-colors"
          >
            Join Us
          </a>
        </ul>

        {/* Mobile Menu Button */}
        <img
          onClick={() => setshowMobileMenu(true)}
          src={assets.menu_icon}
          className="md:hidden w-7 cursor-pointer"
          alt="Menu"
        />
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden ${
          showMobileMenu ? "fixed w-full" : "h-0 w-0"
        }  right-0 top-0 bottom-0 overflow-hidden bg-white transition-all z-100`}
      >
        <div className="flex justify-end p-6 cursor-pointer">
          <img
            onClick={() => setshowMobileMenu(false)}
            src={assets.cross_icon}
            className="w-6"
            alt="Close"
          />
        </div>
        <ul className="flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium">
          <a
            onClick={() => setshowMobileMenu(false)}
            href="#Header"
            className="px-4 py-3 rounded-full inline-block hover:bg-gray-100 transition-colors"
          >
            Home
          </a>
          <a
            onClick={() => setshowMobileMenu(false)}
            href="#About"
            className="px-4 py-3 rounded-full inline-block hover:bg-gray-100 transition-colors"
          >
            About
          </a>
          <a
            onClick={() => setshowMobileMenu(false)}
            href="#Events"
            className="px-4 py-3 rounded-full inline-block hover:bg-gray-100 transition-colors"
          >
            Events
          </a>
          <a
            onClick={() => setshowMobileMenu(false)}
            href="#Contact"
            className="px-4 py-3 rounded-full inline-block hover:bg-gray-100 transition-colors"
          >
            Testimonials
          </a>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
