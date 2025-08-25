import React from "react";
import { assets } from "../assets/assets";
import { MapPin, Mail, Phone } from "lucide-react"; // using lucide-react icons

const Footer = () => {
  return (
    <div
      className="pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden"
      id="Footer"
    >
      <div className="container mx-auto flex flex-col md:flex-row justify-around items-center md:items-start text-center md:text-left gap-10">
        {/* Logo + Title */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-3">
          <img
            src={assets.logo}
            className="w-20 h-20 md:w-30 md:h-30"
            alt="SJCET Palai Logo"
          />
          <div>
            <div className="text-white font-bold text-lg md:text-xl mt-7 leading-tight">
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

        {/* Contact Info */}
        <div className="w-full md:w-1/3 flex flex-col items-center md:items-start text-gray-300 gap-4">
          <MapPin className="text-blue-500 w-5 h-5 mt-1 " />
          <div className="flex items-start gap-3 ">
            <p>
              St. Joseph's College of Engineering and Technology, <br />
              Choondacherry, Palai, <br />
              Kerala, India <br />
              686579
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="text-blue-500 w-5 h-5" />
            <a href="mailto:csi@sjcetpalai.ac.in" className="hover:text-white">
              csi@sjcetpalai.ac.in
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="text-blue-500 w-5 h-5" />
            <a href="tel:+919961163649" className="hover:text-white">
              +91 99611 63649
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-700 py-4 mt-10 text-center text-gray-500"></div>
    </div>
  );
};

export default Footer;
