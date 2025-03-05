import Image from "next/image";
import React from "react";
import Link from "next/link";
import AutCloud from "../../../public/home-images/AutyCloudDark.svg";
import footerbg from "../../../public/home-images/footerbg.png";
import { FacebookIcon, InstaIcon, LinkedInIcon } from "../../../../svg";

const FooterLargeScreen = () => {
  return (
    <div
      className="hidden md:block py-10 md:py-20 font-SFPRODISPLAYREGULAR bg-center bg-cover"
      style={{ backgroundImage: `url(${footerbg.src})` }}
    >
      <div className="container flex md:flex-row gap-10 px-4 justify-between">
        <div className="flex flex-col justify-between w-full md:w-1/2">
          <div>
            <Link href={"/#home"}>
              <Image
                src={AutCloud}
                width={220}
                alt="AutCloud Logo"
                className="cursor-pointer"
              />
            </Link>
            <div className="mt-4 text-[#FFFFFF] text-sm md:text-base font-normal w-full max-w-[60%] md:text-left">
              Grow your car rental business with easy and smart management.
              Handle bookings, automate tasks, and improve customer service all
              in one place.
            </div>
          </div>
          <div className="text-white">
            © 2025 AutyCloud | All rights reserved.
          </div>
        </div>

        <div>
          <ul className="text-base font-normal flex flex-wrap gap-4 md:gap-10 justify-start w-full text-[#8F9FA3] md:text-[#FFFFFF]">
            <li>
              <Link href={"/features"}>Features</Link>
            </li>
            {/* <li>
              <Link href={"/#whyautycloud"}>Why Auty Cloud</Link>
            </li> */}
            <li>
              <Link href={"/pricing"}>Pricing</Link>
            </li>
            <li>
              <Link href={"/#privacy-policy"}>FAQs</Link>
            </li>
            {/* <li>
              <Link href={"/#testimonial"}>Testimonials</Link>
            </li> */}

            <li>
              <Link href={"/ContactUs"}>Contact Us</Link>
            </li>
            <li>
              <Link href={"#"}>Blog</Link>
            </li>
          </ul>

          <div className="flex flex-col md:flex-row items-center justify-between pl-6 md:pl-[30px] w-full mt-12 md:mt-36">
            <div className="w-full mt-20 md:w-auto flex flex-col md:text-left">
              <p className="font-bold text-lg text-white">Contact Us</p>
              <p className="font-medium text-base text-[#8F9FA3]">
                <a href="tel:+971565596329" className="hover:text-[#5236FF]">
                  +971 56 559 6329‬
                </a>
              </p>
              <p className="font-medium text-base text-[#8F9FA3]">
                <a
                  href="mailto:info@autycloud.com"
                  className="hover:text-[#5236FF]"
                >
                  info@autycloud.com
                </a>
              </p>
            </div>

            <div className="flex flex-col space-y-4 mt-4 md:mt-0">
              <Link href="https://www.facebook.com/autycloud">
                <FacebookIcon />
              </Link>
              <Link href="https://www.instagram.com/autycloud/">
                <InstaIcon />
              </Link>
              <Link href="https://www.linkedin.com/company/autycloud">
                <LinkedInIcon />
              </Link>
              {/* <Link href="https://www.pinterest.com/autycloud/">
      <Pinterest />
    </Link> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FooterSmallScreen = () => {
  return (
    <div
      className="block md:hidden py-10 md:py-20 font-SFPRODISPLAYREGULAR bg-center bg-cover"
      style={{ backgroundImage: `url(${footerbg.src})` }}
    >
      <div className="container px-4 mx-auto flex flex-col md:flex-row gap-10 justify-between">
        <div className="flex flex-col justify-between w-full md:w-1/2 text-center md:text-left">
          <Link href={"/#home"}>
            <Image
              src={AutCloud}
              width={220}
              alt="AutCloud Logo"
              className="mx-auto md:mx-0 cursor-pointer"
            />
          </Link>
          <p className="mt-4 text-white text-sm md:text-base font-normal max-w-md mx-auto md:mx-0">
            Grow your car rental business with easy and smart management. Handle
            bookings, automate tasks, and improve customer service all in one
            place.
          </p>
          <div className="text-white mt-4 md:mt-6">
            © 2025 AutyCloud | All rights reserved.
          </div>
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start">
          <ul className="text-base font-normal flex flex-wrap gap-4 md:gap-6 justify-center md:justify-start text-[#8F9FA3] md:text-[#FFFFFF]">
            <li>
              <Link href={"/features"}>Features</Link>
            </li>
            {/* <li>
              <Link href={"/#whyautycloud"}>Why Auty Cloud</Link>
            </li> */}
            <li>
              <Link href={"/pricing"}>Pricing</Link>
            </li>
            <li>
              <Link href={"/#privacy-policy"}>FAQs</Link>
            </li>
            {/* <li>
              <Link href={"/#testimonial"}>Testimonials</Link>
            </li> */}

            <li>
              <Link href={"/Contact-us"}>Contact Us</Link>
            </li>
            <li>
              <Link href={"#blog"}>Blog</Link>
            </li>
          </ul>

          <div className="mt-8 md:mt-12 text-center md:text-left">
            <p className="font-bold text-lg text-white">Contact Us</p>
            <p className="font-medium text-base text-[#8F9FA3]">
              <a href="tel:+971565596329" className="hover:text-[#5236FF]">
                +971 56 559 6329‬
              </a>
            </p>
            <p className="font-medium text-base text-[#8F9FA3]">
              <a
                href="mailto:info@autycloud.com"
                className="hover:text-[#5236FF]"
              >
                info@autycloud.com
              </a>
            </p>
          </div>

          <div className="flex gap-4 mt-6">
            <a
              href="https://www.facebook.com/autycloud"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FacebookIcon />
            </a>
            <a
              href="https://www.instagram.com/codeupscale"
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstaIcon />
            </a>
            <a
              href="https://www.linkedin.com/company/autycloud"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <>
      <FooterLargeScreen />
      <FooterSmallScreen />
    </>
  );
};

export default Footer;
