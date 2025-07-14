import Link from "next/link";
import React from "react";

export interface ButtonProps {
  buttonTitle: string;
  buttonRoute?: string;
  className?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

const ButtonLink = (props: ButtonProps) => {
  const IconComponent = props?.icon;
  const isExternal = props.buttonRoute?.startsWith("http");

  const buttonContent = (
    <div className="flex items-center justify-center px-4">
      <span className="mr-2">{props?.buttonTitle}</span>
      {IconComponent && <IconComponent />}
    </div>
  );

  return (
    <button
      className={`py-3 my-btn text-sm font-light rounded-2xl ${props.className}`}
    >
      {isExternal ? (
        <a href={props.buttonRoute} target="_blank" rel="noopener noreferrer">
          {buttonContent}
        </a>
      ) : (
        <Link href={props.buttonRoute ?? "#"}>{buttonContent}</Link>
      )}
    </button>
  );
};

export default ButtonLink;
