// import Link from "next/link";
// import React from "react";
// export interface ButtonProps {
//   buttonTitle: string;
//   buttonRoute?: string;
//   className?:string
// }
// const Button = (props: ButtonProps) => {
//   return (
//     <>

//         <button className={` py-2 my-btn text-sm  ${props.className}`}>
//         <Link className="px-4"  href={`${props?.buttonRoute}`}>
//           {props?.buttonTitle}
//         </Link>
//         </button>
//     </>
//   );
// };

// export default Button;

import Link from "next/link";
import React from "react";
export interface ButtonProps {
  buttonTitle: string;
  buttonRoute?: string;
  className?: string;
  icon?: React.ComponentType<{ className?: string }>;
}
const Button = (props: ButtonProps) => {
  const IconComponent = props.icon;
  return (
    <button className={`py-3 my-btn text-sm font-light rounded-2xl  ${props.className}`}>
      <Link href={props?.buttonRoute ?? "#"}>
        <div className="flex items-center justify-center px-4">
          <span className="mr-2">{props?.buttonTitle}</span>
          {IconComponent && (
            <IconComponent />
          )}
        </div>
      </Link>
    </button>
  );
};
export default Button;
