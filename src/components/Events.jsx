import CircularGallery from "./CircularGallery";
import { assets } from "../assets/assets";
import { useEffect, useState } from "react";

const Events = () => {
  const [speed, setSpeed] = useState(0.05);

  useEffect(() => {
    const updateBend = () => {
      // Small devices: width < 768px -> speed 0
      // Large devices: width >= 768px -> speed 3
      setSpeed(window.innerWidth >= 768 ? 0.005 : 0.05);
    };

    updateBend(); // Set initial value
    window.addEventListener("resize", updateBend);

    return () => window.removeEventListener("resize", updateBend);
  }, []);
  const items = [
    { image: assets.event1, text: "TechSprint" },
    { image: assets.event3, text: "Inventra" },
    { image: assets.event4, text: "TechSprint" },
    { image: assets.event5, text: "TechSprint" },
    { image: assets.event6, text: "TechSprint" },
    { image: assets.event7, text: "TechSprint" },
  ];
  return (
    <div id="Events" className="mb-0">
      <h1 className="text-4xl font-bold  text-center ">
        <span className="bg-gradient-to-r from-blue-400 via-blue-400 to-blue-500 bg-clip-text text-transparent ">
          {" "}
          CSI{" "}
        </span>
        <span className="underline underline-offset-4 decoration-1 under font-light ">
          Events
        </span>
      </h1>
      <p className="text-gray-500 text-center mx-auto mt-3 max-w-xs sm:max-w-md mb-0">
        Engage. Experience. Elevate
      </p>

      <div
        className="w-screen relative"
        style={{ height: "80vh", overflow: "hidden" }}
      >
        <CircularGallery
          items={items}
          bend={0}
          textColor="#000000"
          borderRadius={0.05}
          scrollEase={speed}
        />
      </div>
    </div>
  );
};

export default Events;
