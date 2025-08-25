// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";

const About = () => {
  const images = [assets.team, assets.event2, assets.team2]; // add all your images here
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // start fade out

      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length); // change image
        setFade(true); // fade in new image
      }, 300); // match this to the duration-500
    }, 3000); // change image every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-white py-16 md:py-24" id="About">
      {/* Header Section */}
      <div className="relative text-center mb-16 z-10">
        <h1 className="text-4xl font-bold mb-4">
          About{" "}
          <span className="bg-gradient-to-r from-blue-400 via-blue-400 to-blue-500 bg-clip-text text-transparent">
            CSI
          </span>
        </h1>
        <p className=" italic text-lg text-gray-600 max-w-2xl px-9 mx-auto leading-relaxed font-medium">
          "The classroom teaches you the syntax. The textbooks explain the
          theory. But where do you go to build the future? You come here."
        </p>
      </div>
      {/* section1 */}
      <div className="container mx-auto px-8 md:px-20 lg:px-32 mt-20 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT COLUMN: Text Content */}
          <div className="text-left">
            <h1 className="text-4xl text-center sm:text-5xl font-bold text-gray-800 mb-6">
              Computer Society of India
            </h1>
            <p className="text-gray-600 text-center md:text-start text-md leading-relaxed mb-8">
              Founded in 1965, the Computer Society of India (CSI) is the
              nation’s largest and most established body of IT professionals. It
              is a non-profit organization focused on advancing the theory and
              practice of computer science and information technology throughout
              India.
            </p>
            <div className="space-y-4 text-center md:text-start">
              <p className="text-gray-700">
                <strong className="font-bold text-gray-800 ">Vision:</strong> To
                make "IT for Masses" a reality by empowering people with
                knowledge, innovation, and digital opportunities.
              </p>
              <p className="text-gray-700">
                <strong className="font-bold text-gray-800">Mission:</strong> To
                nurture talent and enable growth by uniting students, educators,
                and industry leaders.
              </p>
            </div>
          </div>
          {/* RIGHT COLUMN: Image Gallery */}
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Main Image */}
            <div className="relative z-10 p-2 rounded-3xl transform hover:scale-105 transition-transform duration-300 w-full max-w-md">
              <img
                src={assets.logo_dark}
                alt="CSI LOGO"
                className="w-sm h-sm object-cover rounded-2xl"
              />
            </div>
            {/* Decorative background elements */}
            <div className="absolute -top-8 -left-8 w-40 h-40 bg-blue-50 rounded-full opacity-50 blur-xl"></div>
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-indigo-50 rounded-full opacity-50 blur-xl"></div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-8 md:px-20 mb-5 lg:px-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT COLUMN: Image Gallery */}
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Main Image */}
            <div className="relative z-10 p-2 rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-300 w-full max-w-xl h-96">
              <img
                src={images[currentIndex]}
                alt="CSI SJCET Palai Team in action"
                className={`w-full h-full object-cover rounded-2xl transition-opacity duration-500 ${
                  fade ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
            {/* Decorative background elements */}
            <div className="absolute -top-8 -left-8 w-40 h-40 bg-blue-50 rounded-full opacity-50 blur-xl"></div>
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-indigo-50 rounded-full opacity-50 blur-xl"></div>
          </div>

          {/* RIGHT COLUMN: Text Content */}
          <div className="text-left">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
              Go Beyond the Classroom.
            </h1>
            <p className="text-gray-600 leading-relaxed mb-6">
              At CSI SJCET Palai, we're the launchpad for your tech career.
              We're a community of doers, tinkerers, and innovators who believe
              the best way to learn is by building something real.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              As a student chapter of the Computer Society of India (est. 1965),
              we connect you with the skills, people, and opportunities to turn
              your ambition into a portfolio that stands out.
            </p>
            <a href="#Events">
              <button className="bg-blue-500 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:bg-blue-600 transition-all duration-300 transform hover:scale-105">
                Explore Our Events
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
