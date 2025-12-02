import React from "react";
import { features } from "../constants/index";

const Feature = () => {
  return (
    <div className="relative mt-10 border-b border-neutral-800">
      <div className="text-center">
        <span className="bg-neutral-900  text-orange-500  rounded-full  h-6 text-sm font-medium px-2 py-1 uppercase">
          feature
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-10 lg:mt-20 tracking-wide">
          Easily build{" "}
          <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
            your code
          </span>
        </h2>
      </div>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-5 container mx-auto my-10">
        {features.map((feature, index) => (
          <div className="flex">
            <div className="w-10 h-10 p-2 bg-neutral-900 text-orange-700 flex rounded-full">
              {feature.icon}
            </div>
            <div className="ml-5">
              <h2 className="mt-1 mb-3 text-md">{feature.text}</h2>
              <p className="text-sm/6 text-neutral-500 text-justify">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feature;
