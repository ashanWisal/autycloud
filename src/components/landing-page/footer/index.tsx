import Image from "next/image";
import React from "react";
import Link from "next/link";
import AutCloud from "../../../public/home-images/AutyCloudDark.svg";
import footerbg from "../../../public/home-images/footerbg.png";
import { FacebookIcon, InstaIcon, LinkedInIcon } from "../../../../svg";

const FooterLargeScreen = () => {
  return (
    <div
      className="hidden md:block py-6 md:py-10 font-SFPRODISPLAYREGULAR bg-center bg-cover"
      style={{ backgroundImage: `url(${footerbg.src})` }}
    >
      <div className="container flex md:flex-row gap-8 px-4 justify-between">
        <div className="flex flex-col justify-between w-full md:w-1/2">
          <div>
            <Link href={"/home"}>
              <Image
                src={AutCloud}
                width={180}
                height={60}
                alt="AutCloud Logo"
                className="cursor-pointer"
              />
            </Link>
            <div className="mt-2 text-[#FFFFFF] text-xs md:text-sm font-normal w-full max-w-[60%] md:text-left">
              Grow your car rental business with easy and smart management.
              Handle bookings, automate tasks, and improve customer service all
              in one place.
            </div>
          </div>
          <div className="text-white text-xs md:text-sm">
            © 2025 AutyCloud | All rights reserved.
          </div>
        </div>

        <div>
          <ul className="text-sm font-normal flex flex-wrap gap-4 justify-start w-full text-[#8F9FA3] md:text-[#FFFFFF]">
            <li>
              <Link href={"/about-us"}>About Us</Link>
            </li>
            {/* <li>
              <Link href={"/pricing"}>Pricing</Link>
            </li> */}
            <li>
              <Link href={"/blog"}>Blog</Link>
            </li>
            <li>
              <Link href={"/Contact-us"}>Contact Us</Link>
            </li>
            <li>
              <Link href={"/privacy-policy"}>Privacy Policy</Link>
            </li>
            <li>
              <Link href={"/referral"}>Referral</Link>
            </li>
          </ul>

          <div className="flex flex-col md:flex-row items-center justify-between pl-4 md:pl-6 w-full mt-8 md:mt-20">
            <div className="w-full md:w-auto flex flex-col md:text-left">
              <p className="font-bold text-base text-white">Contact Us</p>
              <p className="font-medium text-sm text-[#8F9FA3]">
                <a href="tel:+971565596329" className="hover:text-[#5236FF]">
                  +971 56 559 6329‬
                </a>
              </p>
              <p className="font-medium text-sm text-[#8F9FA3]">
                <a
                  href="mailto:info@autycloud.com"
                  className="hover:text-[#5236FF]"
                >
                  info@autycloud.com
                </a>
              </p>
            </div>

            <div className="flex flex-col space-y-3 mt-4 md:mt-0">
              <a
                href="https://www.facebook.com/autycloud"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.instagram.com/autycloud/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <InstaIcon />
              </a>
              <a
                href="https://www.linkedin.com/company/autycloud"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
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
      className="block md:hidden py-6 font-SFPRODISPLAYREGULAR bg-center bg-cover"
      style={{ backgroundImage: `url(${footerbg.src})` }}
    >
      <div className="container px-4 mx-auto flex flex-col gap-6 justify-between">
        <div className="text-center">
          <Link href={"/home"}>
            <Image
              src={AutCloud}
              width={180}
              height={60}
              alt="AutCloud Logo"
              className="mx-auto cursor-pointer"
            />
          </Link>
          <p className="mt-2 text-white text-xs font-normal max-w-xs mx-auto">
            Grow your car rental business with easy and smart management. Handle
            bookings, automate tasks, and improve customer service all in one
            place.
          </p>
          <div className="text-white mt-2 text-xs">
            © 2025 AutyCloud | All rights reserved.
          </div>
        </div>

        <div className="flex flex-col items-center text-center">
          <ul className="text-sm font-normal flex flex-wrap gap-3 justify-center text-[#8F9FA3]">
            <li>
              <Link href={"/about-us"}>About Us</Link>
            </li>
            {/* <li>
              <Link href={"/pricing"}>Pricing</Link>
            </li> */}
            <li>
              <Link href={"/blog"}>Blog</Link>
            </li>
            <li>
              <Link href={"/Contact-us"}>Contact Us</Link>
            </li>
            <li>
              <Link href={"/privacy-policy"}>Privacy Policy</Link>
            </li>
            <li>
              <Link href={"/referral"}>Referral</Link>
            </li>
          </ul>

          <div className="mt-6">
            <p className="font-bold text-base text-white">Contact Us</p>
            <p className="font-medium text-sm text-[#8F9FA3]">
              <a href="tel:+971565596329" className="hover:text-[#5236FF]">
                +971 56 559 6329‬
              </a>
            </p>
            <p className="font-medium text-sm text-[#8F9FA3]">
              <a
                href="mailto:info@autycloud.com"
                className="hover:text-[#5236FF]"
              >
                info@autycloud.com
              </a>
            </p>
          </div>

          <div className="flex gap-3 mt-4">
            <a
              href="https://www.facebook.com/autycloud"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FacebookIcon />
            </a>
            <a
              href="https://www.instagram.com/autycloud/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <InstaIcon />
            </a>
            <a
              href="https://www.linkedin.com/company/autycloud"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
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
