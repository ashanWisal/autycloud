import Image from "next/image";
import reason_cardOne from "../../../public/home-images/reason_cardOne.svg";

const ReasonCardOne = (data: any) => {
  return (
    <div className="w-full p-5">
      <Image
        src={reason_cardOne}
        alt="DashboardImage"
        className="shadow-white border-[#b5b6bb42] shadow-xl rounded-2xl"
        height={900}
      />
      <div className="font-SFPRODISPLAYREGULAR -ml-5">
        <p className="font-bold text-2xl mb-1">{data?.heading}</p>
        <p className="font-light text- mr-16 mb-0">{data?.subheading}</p>
      </div>
    </div>
  );
};

export default ReasonCardOne;
