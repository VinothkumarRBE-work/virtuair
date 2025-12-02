import React from "react";
import codeImg from "../assets/code.jpg";
import { checklistItems } from "../constants";
import { CheckCircle2 } from "lucide-react";
const Workflow = () => {
  return (
    <div className="relative mt-10 border-b border-neutral-800">
      <div className="text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wide">
          Accelerate your{" "}
          <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
            coding workflow
          </span>
        </h2>
      </div>
      <div className="flex flex-wrap items-center">
        <div className="w-full lg:w-1/2">
          <img src={codeImg} alt="CodeImage" />
        </div>
        <div className="w-full lg:w-1/2">
          {checklistItems.map((item, index) => (
            <div className="flex">
              <CheckCircle2 className="text-green-400 mx-6 h-10 w-10 p-2 rounded-full"></CheckCircle2>
              <div>
                <h2 className="text-md p-2">{item.title}</h2>
                <p className="text-sm/6 text-neutral-500 text-justify p-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Workflow;
