import React from "react";
import Testimnoials from "../testimonial";
import Avtar from "../../../public/home-images/avtar.png";
import AvtarTwo from "../../../public/home-images/avtar-2.png";
import AvtarThree from "../../../public/home-images/avtar-3.png";
import Image from "next/image";
import { BlueIcon, PinkArrow, RedArrow, YellowArrow } from "../../../../svg";
import abc from "../../../public/home-images/unviel-bg.svg";

const Unveil = () => {
  return (
    <div className=" pb-10 bg-[#F8F9FD] unviel-bg" id="testomonial">
      <div className=" flex items-center justify-center ">
        <div className="py-10 text-center text-7xl font-bold text-black">
          <div className="flex justify-between">
            <div className="">
              <div className=" justify-center items-center">
                <Image src={Avtar} alt="Sophia Frank" className="mb-2" />
                <YellowArrow />
                <p className="font-light bg-[#FFA500] rounded-2xl py-2 px-4 text-center mt- mr-96">
                  Sophia Frank
                </p>
              </div>
            </div>
            <div>
              <div className="flex flex-col items-end">
                <Image src={AvtarTwo} alt="Sophia Frank" className="mb-3 mr-40" />
                <div className=" ml-5">
                  <BlueIcon />
                  <p className="font-light bg-[#00FFFF] rounded-2xl py-2 px-4 text-center mr-11 mt-3">
                    Scarlet John
                  </p>
                </div>
              </div>
            </div>
          </div>
          <span>
            Unveil the Companies <br /> embark On A Journey Of Growth <br />
            With RentFLY.
          </span>
          <div>
            <div className="flex">
              <div className=" justify-center items-center">
                <Image src={AvtarThree} alt="Sophia Frank" className="mb-2" />
                <PinkArrow />
                <p className="font-light bg-[#EE82EE] rounded-2xl py-2 px-4 text-center mt- mr-96 w-[30%]">
                  Camelia Clark
                </p>
              </div>
              <div className="flex justify-end">
                <div className="flex flex-col items-center mt-14 ml-40">
                  <Image
                    src={Avtar}
                    alt="Alison Smith"
                    className="mb-2 ml-20"
                  />
                  <div className="flex justify-center mb-2">
                    <RedArrow />
                  </div>
                  <p className="font-light bg-[#FE69B4] rounded-2xl py-2 px-4 text-center w-full">
                    Alison Smith
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="  lg:flex lg:space-x-6  grid grid-cols-1 "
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
