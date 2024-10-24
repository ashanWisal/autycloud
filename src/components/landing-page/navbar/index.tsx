"use client";
import React, { useState } from "react";
import Logo from "../../../public/home-images/Rentfly-logo.png";
import Link from "next/link";
import Image from "next/image";
import Button from "../button";
import { MdNoEncryption } from "react-icons/md";
import { GiCancel, GiHamburgerMenu } from "react-icons/gi";
export interface NavbarProps {
  bgColor?: string;
}
const Navbar = (props: NavbarProps) => {
  const [mobileShow, setMobileShow] = useState<Boolean>(false);
  return (
    <>
      <nav
        className={`res-pad px-5 py-3 flex items-center custom-nvabr  justify-between fixed z-50 w-full bg-[rgba(255,255,255,0.15)] shadow-custom backdrop-blur ${props?.bgColor}`}
      >
        <div className="menu">
          <ul className="flex space-x-8 text-[#151418] justify-center items-center mb-0 font-light text-lg font-SFPRODISPLAYREGULAR">
            <li>
              <Link href={"/#intregation"}>Integrations</Link>
            </li>
            <li>
              <Link href={"/#features"}>Features</Link>
            </li>
            <li>
              <Link href={"/#pricing"}>Pricing</Link>
            </li>
            <li>
              <Link href={"/#services"}>Services</Link>
            </li>
            <li>
              <Link href={"/#testomonial"}>Testomonial</Link>
            </li>
            <li>
              {/* <Link href={"/#faqs"}>FAQs</Link> */}
            </li>
            {/* <Button buttonTitle="Demo Version" buttonRoute={"/"} /> */}
          </ul>
        </div>
       
          <div className="absolute left-1/2 transform -translate-x-1/2 ">
            <Image className="res-width" src={Logo} width={200} alt="RentFLY" />
          </div>
          <div className="flex space-x-3 items-center font-SFPRODISPLAYREGULAR">
            <Button
              buttonTitle="Login"
              className=" font-light text-lg  "
              buttonRoute={"https://app.autoupscale.com/login"}
            />
            <Button
              buttonTitle="Sign up"
              className="text-white bg-[#5236FF] rounded-2xl font-light text-lg font-SFPRODISPLAYREGULAR p-3"
              buttonRoute={"https://app.autoupscale.com/signup"}
            />
          </div>
      
      </nav>
      <nav className=" lg:hidden block">
        <div className="px-5 py-3 flex justify-between bg-[#5236FF]">
          <div className="">
            <Image src={Logo} width={200} alt="" />
          </div>
          <div>
            {!!Boolean(mobileShow) ? (
              <GiCancel
                onClick={() => {
                  setMobileShow(false);
                }}
                className="text-white text-3xl"
              />
            ) : (
              <GiHamburgerMenu
                onClick={() => {
                  setMobileShow(true);
                }}
                className="text-white text-3xl"
              />
            )}
          </div>
        </div>
        {!!Boolean(mobileShow) && (
          <div
            className=" text-center w-full left-0 "
            style={{ transitionDuration: ".5s" }}
          >
            <div className="menu bg-[#5236FF] text-white">
              <ul className="grid space-y-5 p-3 text-md justify-center items-center">
                <li>
                  <Link href={"/#intregation"}>Integrations</Link>
                </li>
                <li>
                  <Link href={"/#features"}>Features</Link>
                </li>
                <li>
                  <Link href={"/#pricing"}>Pricing</Link>
                </li>
                <li>
                  <Link href={"/#services"}>Services</Link>
                </li>
                <li>
                  <Link href={"/#testomonial"}>Testomonial</Link>
                </li>
                <li>
                  <Link href={"/#faqs"}>Faq</Link>
                </li>
                <Button
                  buttonTitle="Login"
                  className="text-white "
                  buttonRoute={"https://app.autoupscale.com/login"}
                />
                <Button
                  buttonTitle="Sign up"
                  className="text-white"
                  buttonRoute={"https://app.autoupscale.com/signup"}
                />
              </ul>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
