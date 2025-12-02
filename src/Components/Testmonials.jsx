import React from "react";
import { testimonials } from "../constants";

const Testmonials = () => {
  return (
    <div className="border-b border-neutral-800">
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider text-center my-8">
        What People Are Saying
      </h2>
      <div className="grid grid-cols-1 mg:grid-cols-2 lg:grid-cols-3 gap-5 container mx-auto my-10">
        {testimonials.map((test, index) => (
          <div className="bg-neutral-900 flex flex-col justify-between">
            <p className="text-sm/6 text-neutral-500 text-justify m-5">
              {test.text}
            </p>
            <div className="flex mb-5">
              <img
                src={test.image}
                className="h-10 w-10 rounded-[100px] mx-5"
                alt=""
              />
              <div>
                <h2>{test.user}</h2>
                <p className="text-neutral-500 text-sm">{test.company}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testmonials;
