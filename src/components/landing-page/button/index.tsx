import Link from "next/link";
import React from "react";
export interface ButtonProps {
  buttonTitle: string;
  buttonRoute?: string;
  className?:string
}
const Button = (props: ButtonProps) => {
  return (
    <>

        <button className={` py-2  rounded-lg my-btn   bg-white text-gray-800 text-sm  ${props.className}`}>
        <Link className="px-4 text-black"  href={`${props?.buttonRoute}`}>
          {props?.buttonTitle}
        </Link>
        </button>
    </>
  );
};

export default Button;
