import Image from "next/image";
import React from "react";
import FooterLogo from "../../../public/home-images/footer-logo.png";
import Mail from "../../../public/home-images/mail.svg";
import Twitter from "../../../public/home-images/twitter.svg";
import Instagram from "../../../public/home-images/instagram.svg";
import Telegram from "../../../public/home-images/telegram.svg";
import Link from "next/link";
import Logo from "../../../public/home-images/Rentfly-logo.png";
import Rent_logo from "../../../public/home-images/Rent_logo.png";
import AutCloud from "../../../public/home-images/AutyCloudDark.svg";
import { FacebookIcon, InstaIcon, LinkedInIcon } from "../../../../svg";
import footerbg from "../../../public/home-images/footerbg.png";
const Footer = () => {
  return (
    <>
      <div
        className="py-10 md:py-20 font-SFPRODISPLAYREGULAR bg-center bg-cover"
        style={{ backgroundImage: `url(${footerbg.src})` }}
      >
        <div className="container flex md:flex-row gap-10 px-4">
          <div className="flex flex-col justify-between w-full md:w-1/2">
            <div className="">
              <Link href={"/#home"}>
                <Image
                  src={AutCloud}
                  width={220}
                  alt=""
                  className="cursor-pointer"
                />
              </Link>
              <div className="mt-4 text-[#FFFFFF] text-sm md:text-base font-normal w-full md:w-[83l%]">
                The first free end-to-end analytics service for the site,
                designed to work with enterprises of various levels and business
                segments.
              </div>
              <ul className="flex gap-2 mt-2 p-0">
                <li className="cursor-pointer">
                  <a href="https://www.facebook.com/autycloud" target="__blank">
                    <FacebookIcon />
                  </a>
                </li>

                {/* <li className="cursor-pointer">
                  <a href="https://www.instagram.com/codeupscale?igsh=MWZhb3VuN3BoZzF6cw==">
                    <InstaIcon />
                  </a>
                </li> */}

                <li>
                  <a href="https://www.linkedin.com/company/autycloud/">
                    <LinkedInIcon />
                  </a>
                </li>
              </ul>
            </div>
            <div className="text-white">
              © 2025 AutyCloud | All rights reserved.
            </div>
          </div>
          {/* <div className="lg:w-1/2 lg:pl-5 font-SFPRODISPLAYREGULAR">
              <div className="flex flex-col lg:flex-row">
                <div className="w-full lg:w-1/2">
            <ul className="text-gray-300 flex flex-col justify-center space-y-3">
              <li>
                <Link href={"/#pricing"}>Pricing</Link>
              </li>
              <li>
                <Link href={"/#features"}>Features</Link>
              </li>
              <li>
                <Link href={"/#services"}>Services</Link>
              </li>
            </ul>
          </div>
                
              </div>
            </div> */}
          {/* <div className="my-3">
            <hr className="bg-white h-[2px]" />
          </div> */}

          <div>
            <div>
              <ul className="text-base font-normal flex flex-wrap gap-4 md:gap-10 justify-start w-full text-[#8F9FA3] md:text-[#FFFFFF]">
                <li>
                  <Link href={"/#faqs"}>Features</Link>
                </li>
                <li className="w-auto whitespace-nowrap">
                  <Link href={"/#whyautycloud"}>Why Auty Cloud</Link>
                </li>
                <li>
                  <Link href={"/#pricing"}>Pricing</Link>
                </li>
                <li>
                  <Link href={"/#testimonial"}>Testimonials</Link>
                </li>
                <li>
                  <Link href={"/#privacy-policy"}>FAQs</Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col pl-[30px]">
              <div className="md:text-white  w-full flex flex-col mt-36 ">
                <p className="font-bold text-lg">Contact Us</p>
                <p className="font-medium text-base text-[#8F9FA3] mb-0 ">
                  +971 56 559 6329‬
                </p>
                <p className="font-medium text-base text-[#8F9FA3] ">
                  info@autycloud.com
                </p>
              </div>
              {/* <div className="md:text-white  w-full flex flex-col">
                <p className="font-bold text-lg">Location</p>
                <p className="font-medium text-base text-[#8F9FA3] ">
                  483920, Moscow,
                </p>
                <p className="font-medium text-base text-[#8F9FA3]">
                  Myasnitskaya 22/2/5, Office 4
                </p>
              </div> */}
            </div>
          </div>

          {/* <div className="flex flex-col lg:flex-row lg:justify-between lg:space-y-0 space-y-4 lg:text-left text-center text-[#FFFFFF] text-base font-normal">
            <div className="flex lg:justify-start justify-center space-x-3"> 
            <Image  className="mx-1" src={Twitter} alt="Mail"/>
            <Image  className="mx-1" src={Instagram} alt="Mail"/>
            <Image  className="mx-1" src={Telegram} alt="Mail"/>
            </div>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default Footer;
