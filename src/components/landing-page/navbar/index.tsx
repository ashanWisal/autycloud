"use client";
import React, { useState } from "react";
import Logo from "../../../public/home-images/Rentfly-logo.png";
import AutCloud from "../../../public/home-images/AutCloud.svg";
import Link from "next/link";
import Image from "next/image";
import Button from "../button";
import { MdNoEncryption } from "react-icons/md";
import { GiCancel, GiHamburgerMenu } from "react-icons/gi";
import Rent_logo from "../../../public/home-images/Rent_logo.png";

export interface NavbarProps {
  bgColor?: string;
}
const Navbar = (props: NavbarProps) => {
  const [mobileShow, setMobileShow] = useState<Boolean>(false);
  return (
    <>
      <nav
        className={`absolute  top-12 res-pad 2xl:px-[200px] px-[110px] flex items-center custom-nvabr  justify-between   w-full  home-section ${props?.bgColor}`}
      >
        <div className=" hidden sm:hidden lg:block">
          <Link href={"/#home"}>
            <Image
              src={AutCloud}
              width={220}
              alt=""
              className="cursor-pointer"
            />
          </Link>
        </div>
        <div className="menu hidden sm:hidden lg:block">
          <ul className="!flex space-x-8 text-[#151418] justify-center items-center mb-0 font-light text-lg navbar-text">
            <li>
              <Link href={"/#home"}>Home</Link>
            </li>
            <li>
              <Link href={"/#features"}>Features</Link>
            </li>
            <li>
              <Link href={"/price"}>Pricing</Link>
            </li>
            <li>
              <Link href={"/#testimonial"}>Testimonial</Link>
            </li>
            <li>
              <Link href={"/ContactUs"}>Contact Us</Link>
            </li>
            <li>{/* <Link href={"/#faqs"}>FAQs</Link> */}</li>
            {/* <Button buttonTitle="Demo Version" buttonRoute={"/"} /> */}
          </ul>
        </div>

        <div className=" space-x-3 items-center font-SFPRO hidden lg:block">
          <Button
            buttonTitle="Login"
            className=" font-light text-lg  "
            buttonRoute={"https://app.autycloud.com/login"}
          />
          <Button
            buttonTitle="Sign up"
            className="text-white bg-[#5236FF] rounded-2xl font-light text-lg font-SFPRODISPLAYREGULAR p-3"
            buttonRoute={"https://app.autycloud.com/signup"}
          />
        </div>
      </nav>
      <nav className="lg:hidden block mt-2 bg-[#FFFFFF29]">
        <div className="px-3 py-3 flex justify-between ">
          <div className="">
            <Image src={AutCloud} width={200} alt="" />
          </div>
          <div className="flex justify-end w-full">
            {!!Boolean(mobileShow) ? (
              <GiCancel
                onClick={() => {
                  setMobileShow(false);
                }}
                className="text-black text-3xl"
              />
            ) : (
              <GiHamburgerMenu
                onClick={() => {
                  setMobileShow(true);
                }}
                className="text-black text-3xl"
              />
            )}
          </div>
        </div>
        {!!Boolean(mobileShow) && (
          <div
            className="text-center w-full left-0"
            style={{ transitionDuration: ".5s" }}
          >
            <div className="menu bg-white text-black bg-opacity-25 rounded-xl">
              <ul className="grid space-y-5 p-3 text-md justify-center items-center">
                <li>
                  <Link href={"/home"}>Home</Link>
                </li>
                <li>
                  <Link href={"/#features"}>Features</Link>
                </li>
                <li>
                  <Link href={"/price"}>Pricing</Link>
                </li>
                {/* <li>
                  <Link href={"/#services"}>Services</Link>
                </li> */}
                <li>
                  <Link href={"/#testomonial"}>Testomonial</Link>
                </li>
                <li>
                  <Link href={"/contactUs"}>Contact Us</Link>
                </li>
                <Button
                  buttonTitle="Login"
                  className="text-black"
                  buttonRoute={"https://app.autycloud.com/login"}
                />
                <Button
                  buttonTitle="Sign up"
                  className="text-black"
                  buttonRoute={"https://app.autycloud.com/signup"}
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
