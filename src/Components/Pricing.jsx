import React from "react";
import { pricingOptions } from "../constants";
import { SpaceIcon } from "lucide-react";
import { CheckCircle2 } from "lucide-react";

const Pricing = () => {
  return (
    <div className="mt-10">
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider text-center my-8">
        Pricing
      </h2>
      <div className="flex flex-wrap">
        {pricingOptions.map((price, index) => (
          <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
            <div className="p-10 border border-neutral-700 rounded-xl">
              <p className="text-4xl mb-6 items-center">
                {price.title}
                {price.title === "Pro" && (
                  <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text text-sm ">
                    {" "}
                    (Most Popular)
                  </span>
                )}
              </p>
              <p className="text-3xl mb-10">
                {price.price}
                <span className="text-sm tracking-tight text-neutral-400">
                  {" "}
                  /Month
                </span>
              </p>
              {price.features.map((feature, index) => (
                <div className="flex my-3">
                  <CheckCircle2 className="h-10 w-10 p-2"></CheckCircle2>
                  <h2 className="text-md p-2">{feature}</h2>
                </div>
              ))}
              <a
                href="#"
                className="mt-10 px-3 py-2 border border-orange-800 rounded-lg inline-flex justify-center items-center text-center w-full h-12 tracking-tight text-xl hover:bg-amber-900 transition duration-200 hover:border-orange-900"
              >
                Subscribe
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
