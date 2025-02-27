import FluentCardOne from "../fluent-card/fluent-card-one/FluentCardOne";
import Avatr from "../../../public/home-images/avtar-2.png";
import Tony_avatar from "../../../public/home-images/Tony_avatar.svg";
import Alizadeh_avatar from "../../../public/home-images/Alizadeh_avatar.svg";
import fraanklin from "../../../public/home-images/fraanklin.svg";

const ReasonCardTwo = (data: any) => {
  return (
    <div className="font-SFPRO p-3 sm:p-5 rounded-2xl">
      <p className="font-bold text-xl sm:text-2xl mb-1">{data?.heading}</p>
      <p className="font-light text-sm sm:text-base">
        We ensure smooth and efficient management, streamlining processes for
        optimal productivity <br /> and control.
      </p>

      <div className="my-5 flex w-full sm:w-full ml-0 sm:ml-8">
        <FluentCardOne
          icon={Avatr}
          heading="Alizadeh"
          subheading="#123456789"
        />
      </div>

      <div className="my-5 flex w-full sm:w-full ml-0 sm:ml-20">
        <FluentCardOne
          heading="Tony Stark"
          subheading="#123456789"
          icon={Tony_avatar}
        />
      </div>

      <div className="ml-0 sm:ml-8">
        <FluentCardOne
          heading="Franklin"
          subheading="#123456789"
          icon={fraanklin}
        />
      </div>
    </div>
  );
};

export default ReasonCardTwo;
