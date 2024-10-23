import Image from "next/image";
import Tony_avatar from "../../../public/home-images/Tony_avatar.svg";
import Alizadeh_avatar from "../../../public/home-images/Alizadeh_avatar.svg";

const FluentCardOne = (data: any) => {
  return (
    <div className=" flex p-2 w-[281px] rounded-lg  bg-white shadow-custom">
      <div className="  flex  items-center">
        <Image src={data?.icon} alt="avatar" width={60} height={60} />
        <div className="flex flex-col ml-3">
          <p className="font-bold text-lg font-SFPRODISPLAYREGULAR text-[#010101] m-0">
            {data?.heading}
          </p>
          <p className="text-sm m-0 font-SFPRODISPLAYREGULAR text-[#92959E]">
            {data?.subheading}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FluentCardOne;
