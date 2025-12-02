import React from "react";
import { resourcesLinks, platformLinks, communityLinks } from "../constants";

const Footer = () => {
  return (
    <div className="mt-10 container mx-auto">
      <div className="flex justify-between flex-wrap">
        <div>
          <h2>Resources</h2>
          <ul className="mt-8">
            {resourcesLinks.map((res, index) => (
              <li className="text-sm text-neutral-500 my-3">
                <a href={res.href}>{res.text}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Platforms</h2>
          <ul className="mt-8">
            {platformLinks.map((res, index) => (
              <li className="text-sm text-neutral-500 my-3">
                <a href={res.href}>{res.text}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          {" "}
          <h2>Community</h2>
          <ul className="mt-8">
            {communityLinks.map((res, index) => (
              <li className="text-sm text-neutral-500 my-3">
                <a href={res.href}>{res.text}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
