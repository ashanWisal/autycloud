import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image, { StaticImageData } from "next/image";
import React from "react";
export interface FeatureBoxProps {
  featureBoxIcon?: StaticImageData | StaticImport;
  featureBoxTitle?: string;
  fetureBoxExplaination?: string;
  className?: string;
}
const FeatureBox = (props: FeatureBoxProps) => {
  return (
    <>
      <div className=" lg:w-1/4  lg:mt-0 pt-10">
        {props?.featureBoxIcon && (
          <div className=" ">
            <Image
              src={props?.featureBoxIcon}
              alt="CloudImage"
              
              className="w-16 h-[53px] object-contain m-auto"
            />
          </div>
        )}
        <h1 className={`text-2xl font-bold mt-3 ${props?.className}`}>
          {props?.featureBoxTitle}
        </h1>
        <div className="text-sm text-gray-600 mt-2">
          {props?.fetureBoxExplaination}
        </div>
      </div>
    </>
  );
};

export default FeatureBox;
