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

        <button className={` py-2 my-btn text-sm  ${props.className}`}>
        <Link className="px-4"  href={`${props?.buttonRoute}`}>
          {props?.buttonTitle}
        </Link>
        </button>
    </>
  );
};

export default Button;
