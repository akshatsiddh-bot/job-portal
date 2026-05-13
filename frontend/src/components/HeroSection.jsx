import React from "react";
import { FaSearch } from "react-icons/fa";

const HeroSection = () => {
  return (
    <div>
      <div className="text-center mt-2">
        <span className="bg-gray-100 px-4 py-2 rounded-full font-medium text-[#F83002]">
          No. 1 Job Hunt Website
        </span>
        <h1 className="text-5xl font-bold mt-1">
          Search, Apply & <br />
          Get Your <span className="text-[#6A38C2]">Dream Jobs</span>
        </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. At porro
          ipsum sequi tenetur mollitia ullam!
        </p>

        <div className="w-full max-w-xl mx-auto">
          <div
            className="
      flex items-center
      h-12
      border border-gray-300
      rounded-full
      overflow-hidden
      focus-within:ring-2 focus-within:ring-blue-500
    "
          >
            <input
              type="text"
              placeholder="Find your dream jobs"
              className="
        flex-1
        px-4
        h-full
        outline-none
        text-sm
      "
            />

            <button
              className="
        h-full
        px-4.5
        bg-blue-600
        hover:bg-blue-700
        flex items-center justify-center
      "
            >
              <FaSearch className="text-white " />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
