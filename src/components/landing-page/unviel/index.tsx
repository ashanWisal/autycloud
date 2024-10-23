import React from "react";
import Testimnoials from "../testimonial";
import Avtar from "../../../public/home-images/avtar.png";
import AvtarTwo from "../../../public/home-images/avtar-2.png";
import AvtarThree from "../../../public/home-images/avtar-3.png";
import Image from "next/image";
import { BlueIcon, PinkArrow, RedArrow, YellowArrow } from "../../../../svg";
import abc from "../../../public/home-images/unviel-bg.svg";
import sophia_frank from "../../../public/home-images/sophia_frank.png";
import scarlet_john from "../../../public/home-images/scarlet_john.png";
import camelia_clark from "../../../public/home-images/camelia_clark.png";
import alison_smith from "../../../public/home-images/alison_smith.png";

const Unveil = () => {
  return (
    <div
      className=" pb-10 bg-[#F8F9FD] unviel-bg font-SFPRODISPLAYREGULAR"
      id="testomonial" >
      <div className=" flex items-center justify-center ">
        <div className="py-10 text-center text-7xl font-bold text-black">
          <div className="flex justify-between w-full">
            <div className="h-40 w-52	">
              <Image src={sophia_frank} alt="sophia_frank" />
            </div>
            <div className="h-40 w-52 mt-5 ">
              <Image src={scarlet_john} alt="sophia_frank" />
            </div>
          </div>
          <span className="">
            Unveil the Companies <br /> embark On A Journey Of Growth <br />
            With RentFLY hh.
          </span>
          <div className="flex justify-between w-full">
            <div className="h-40 w-60">
              <Image src={camelia_clark} alt="sophia_frank" />
            </div>
            <div className="h-40 w-56	">
              <Image src={alison_smith} alt="sophia_frank" />
            </div>
          </div>
        </div>
      </div>
      <div
        className="  lg:flex lg:space-x-6  grid grid-cols-1 font-SFPRODISPLAYREGULAR mt-11"
        id="testomonial">
        <Testimnoials
          TestimnoialImage={Avtar}
          TestimnoialHeading="Justin Gills"
          TestimnoialSubHeading="@justin "
          TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
        />
        <Testimnoials
          TestimnoialImage={AvtarTwo}
          TestimnoialHeading="Margaret"
          TestimnoialSubHeading="@Margaret"
          TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
        />
        <Testimnoials
          TestimnoialImage={AvtarThree}
          TestimnoialHeading="Leon Edwards"
          TestimnoialSubHeading="@edwards "
          TestimonialComment="
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."/>
        <Testimnoials
          TestimnoialImage={AvtarTwo}
          TestimnoialHeading="Margaret"
          TestimnoialSubHeading="@Margaret"
          TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
        />
        <Testimnoials
          TestimnoialImage={AvtarThree}
          TestimnoialHeading="Leon Edwards"
          TestimnoialSubHeading="@edwards "
          TestimonialComment="
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...

               "
        />
      </div>
      <div
        className="  lg:flex lg:space-x-6 ml-6 mt-5 grid grid-cols-1 "
        id="testomonial"
      >
        <Testimnoials
          TestimnoialImage={Avtar}
          TestimnoialHeading="Justin Gills"
          TestimnoialSubHeading="@justin "
          TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
        />
        <Testimnoials
          TestimnoialImage={AvtarTwo}
          TestimnoialHeading="Margaret"
          TestimnoialSubHeading="@Margaret"
          TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
        />
        <Testimnoials
          TestimnoialImage={AvtarThree}
          TestimnoialHeading="Leon Edwards"
          TestimnoialSubHeading="@edwards "
          TestimonialComment="
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...

               "
        />
        <Testimnoials
          TestimnoialImage={AvtarTwo}
          TestimnoialHeading="Margaret"
          TestimnoialSubHeading="@Margaret"
          TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
        />
        <Testimnoials
          TestimnoialImage={AvtarThree}
          TestimnoialHeading="Leon Edwards"
          TestimnoialSubHeading="@edwards "
          TestimonialComment="
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...

               "
        />
      </div>
    </div>
  );
};

export default Unveil;
