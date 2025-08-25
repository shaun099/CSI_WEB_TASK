// eslint-disable-next-line no-unused-vars
import React from "react";
import Navbar from "./Navbar";

const Header = () => {
  return (
    <div
      className="h-screen mb-4 bg-cover bg-center flex items-center w-full"
      style={{ backgroundImage: "url('/header_img.webp')" }}
      id="Header"
    >
      <Navbar />

      <div className="relative container mt-32 mx-auto py-4 px-6 md:px-20 lg:px-32 text-white z-10 md:text-center">
        <h2 className="text-5xl sm:text-5xl md:text-6xl md:leading-tight inline-block max-w-4xl font-extrabold pt-20 text-white">
          <span className="block animate-slideUp delay-100 bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 bg-clip-text text-transparent">
            Innovate. Execute. Lead.
          </span>
          <span className="block mt-6 text-lg md:text-xl font-medium animate-fadeIn delay-300 text-white/80 max-w-2xl mx-auto">
            The Computer Society of India at SJCET. Your hub for collaboration,
            creation, and career growth.
          </span>
        </h2>

        <div className="space-x-6 mt-12">
          <a
            href="#Contact"
            className="border border-white px-12 py-3 font-medium rounded-full transition-all duration-300 hover:bg-white hover:text-black hover:scale-105"
          >
            Join Us
          </a>
        </div>

        <div className="flex justify-center mt-24">
          <a href="#NextSection" className="animate-bounce">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              ></path>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
