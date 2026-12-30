import React from "react";
import { assets } from "../../assets/assets";
import SearchBar from "./SearchBar";

const Hero = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full md:pt-36 pt-20 px-7 md:px-0 space-y-7 text-center bg-gradient-to-b from-[#E4D2FF] via-[#F0E5FF] to-[#F8F4FF]">
      <h1 className="md:text-home-heading-large text-home-heading-small relative font-bold text-[#54218C] max-w-3xl mx-auto">
        Discover the art of learning.
        <br />
        <span className="relative text-[#7C3AED]">
          Design your future
          <img
            src={assets.sketch}
            alt="sketch"
            className="md:block hidden absolute -bottom-7 right-0"
          />
        </span>{" "}
        with Edvanta.
      </h1>

      <p className="hidden md:block text-[#6B5B7E] max-w-2xl mx-auto leading-relaxed">
        Explore thoughtfully curated courses, learn from exceptional educators,
        and cultivate the skills to shape a future filled with possibilities.
      </p>

      <p className="md:hidden text-[#6B5B7E] max-w-sm mx-auto leading-relaxed">
        Learn from inspiring educators and build the skills to create your
        future with Edvanta.
      </p>
      <SearchBar />
    </div>
  );
};

export default Hero;
