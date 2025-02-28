import React from "react";
import { ArrowIcon, PlayIcon } from "../../../../svg";
import ButtonLink from "../button";

const ButtonSection: React.FC = () => {
  return (
    <div className="mt-8 mb-16 font-SFPRO">
      <ButtonLink
        className="bg-[#5236FF] rounded-2xl text-white sm:!text-xl w-[250px] h-[80px]"
        buttonTitle="Start Free Trial"
        buttonRoute="https://app.autycloud.com/login"
        icon={ArrowIcon}
      />
      <ButtonLink
        className="bg-[#15192C] rounded-2xl text-white ml-4 sm:!text-xl w-[250px] h-[80px] mt-3"
        buttonTitle="Get Demo"
        buttonRoute="https://app.autycloud.com/login"
        icon={PlayIcon}
      />
    </div>
  );
};

export default ButtonSection;
