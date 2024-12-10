"use client"; // Add this at the top of the file

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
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
import Emily from "../../../public/home-images/Emily .svg";
import Jessica from "../../../public/home-images/Jessica .svg";
import Jonathan from "../../../public/home-images/Jonathan .svg";
import Sarah from "../../../public/home-images/Sarah .svg";
import davd from "../../../public/home-images/davd.svg";
import jasicaa from "../../../public/home-images/jasicaa.svg";
import saraa from "../../../public/home-images/saraa.svg";
import devis from "../../../public/home-images/devis.svg";
import evans from "../../../public/home-images/evans.svg";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Unveil = () => {
  const Slider = dynamic(() => import("react-slick"), { ssr: false });

  const topSliderSettings = {
    dots: false,
    infinite: true,
    speed: 5000,
    slidesToShow: 5, 
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 30,
    cssEase: "linear",
    rtl: false,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 1440, 
        settings: { slidesToShow: 5, slidesToScroll: 1 },
      },
      {
        breakpoint: 1370, 
        settings: { slidesToShow: 3, slidesToScroll: 1 },
      },
      {
        breakpoint: 1024, 
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
      {
        breakpoint: 768, 
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 480, 
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };
  
  const bottomSliderSettings = {
    dots: false,
    infinite: true,
    speed: 5000,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 30,
    cssEase: "linear",
    rtl: true,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 1440, 
        settings: { slidesToShow: 5, slidesToScroll: 1 },
      },
      {
        breakpoint: 1370, 
        settings: { slidesToShow: 3, slidesToScroll: 1 },
      },
      {
        breakpoint: 1024, 
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
      {
        breakpoint: 768, 
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 480, 
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };
  
  return (
    <div
      className="pb-10 bg-[#F8F9FD] unviel-bg font-SFPRODISPLAYREGULAR"
      id="testomonial"
    >
      <div className="flex items-center justify-center">
        <div className="py-10 text-center text-7xl font-bold text-black">
          <div className="hidden sm:flex justify-between w-full">
            <div className="h-40 w-52">
              <Image src={sophia_frank} alt="sophia_frank" />
            </div>
            <div className="h-40 w-52 mt-5">
              <Image src={scarlet_john} alt="scarlet_john" />
            </div>
          </div>
          <span className="font-bold text-center text-4xl sm:text-5xl lg:text-[80px] text-[#151418]">
            Unveil the Companies <br className="hidden sm:inline" /> embark On A
            Journey Of Growth <br className="hidden sm:inline" />
            With AutyCloud.
          </span>
          <div className="hidden sm:flex justify-between w-full">
            <div className="h-40 w-60">
              <Image src={camelia_clark} alt="sophia_frank" />
            </div>
            <div className="h-40 w-56">
              <Image src={alison_smith} alt="sophia_frank" />
            </div>
          </div>
        </div>
      </div>
      <div className="testimonial-container overflow-hidden" id="testimonial">
        <div className="flex flex-col lg:flex-row lg:space-x-6 font-SFPRO justify-center items-center ">
          <Slider {...topSliderSettings} className="custom-slider">
            <Testimnoials
              TestimnoialImage={Jonathan}
              TestimnoialHeading="Jonathan Harris"
              TestimnoialSubHeading="@jharris"
              TestimonialComment="AutyCloud intuitive, user-friendly interface is impressive. Navigating through the platform is effortless, and the responsiveness is outstanding. Adding more options for personalizing the experience would make it even better."
            />
            <Testimnoials
              TestimnoialImage={saraa}
              TestimnoialHeading="Sarah Mitchell"
              TestimnoialSubHeading="@smitchell"
              TestimonialComment="My experience with AutyCloud has been excellent. The layout is clean and efficient, which helps me stay productive. While the platform is already smooth, streamlining the content creation process would be a welcome enhancement."
            />
            <Testimnoials
              TestimnoialImage={davd}
              TestimnoialHeading="David Chen"
              TestimnoialSubHeading="@davidc"
              TestimonialComment="AutyCloud delivers reliable functionality and meets all of my expectations. However, improving the design to be more intuitive for less tech-savvy users would make it even more accessible to a broader audience."
            />
            <Testimnoials
              TestimnoialImage={Emily}
              TestimnoialHeading="Emily Wright"
              TestimnoialSubHeading="@emilyw"
              TestimonialComment="The platform continues to perform exceptionally well in terms of stability and responsiveness. Although there are some repetitive elements, I’m pleased with the overall consistency and look forward to future updates."
            />
            <Testimnoials
              TestimnoialImage={jasicaa}
              TestimnoialHeading="Jessica Lee"
              TestimnoialSubHeading="@jessical"
              TestimonialComment="As a frequent user, I’m impressed with the consistent updates and improvements AutyCloud offers. For someone managing multiple projects, having more advanced tools would elevate the platform’s usefulness significantly."
            />
          </Slider>
        </div>
      </div>
      <div className="testimonial-container overflow-hidden" id="testomonial">
        <div className="flex flex-col lg:flex-row lg:space-x-6 font-SFPRO justify-center items-center mt-11 scroll-ltr">
          <Slider {...bottomSliderSettings} className="custom-slider">
            <Testimnoials
              TestimnoialImage={devis}
              TestimnoialHeading="Michael Davis"
              TestimnoialSubHeading="@miked"
              TestimonialComment="The platform’s performance is consistently reliable and fast, which is crucial for my work. That said, I’d love to see more creative resources and templates available to enrich the content design experience."
            />
            <Testimnoials
              TestimnoialImage={Sarah}
              TestimnoialHeading="Rachel Scott"
              TestimnoialSubHeading="@rachelsc"
              TestimonialComment="My time with AutyCloud has been mostly positive. Although I’ve experienced a few moments of confusion navigating certain options, the excellent support team has always been quick to assist me."
            />
            <Testimnoials
              TestimnoialImage={Jonathan}
              TestimnoialHeading="Daniel King"
              TestimnoialSubHeading="@danielk"
              TestimonialComment="The platform’s performance is consistently reliable and fast, which is crucial for my work. That said, I’d love to see more creative resources and templates available to enrich the content design experience."
            />
            <Testimnoials
              TestimnoialImage={Emily}
              TestimnoialHeading="Olivia Carter"
              TestimnoialSubHeading="@oliviac"
              TestimonialComment="My time with AutyCloud has been mostly positive. Although I’ve experienced a few moments of confusion navigating certain options, the excellent support team has always been quick to assist me."
            />
            <Testimnoials
              TestimnoialImage={evans}
              TestimnoialHeading="Christopher Evans"
              TestimnoialSubHeading="@cevans"
              TestimonialComment="I’m highly satisfied with AutyCloud modern design and powerful features. Adding more personalization options would further enhance the user experience, making it feel truly tailored."
            />
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Unveil;
