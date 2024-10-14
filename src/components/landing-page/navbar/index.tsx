"use client";
import React, { useState } from "react";
import Logo from "../../../public/home-images/autoupscale-logo.png";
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
        className={`res-pad px-24 py-3 lg:flex  xl:flex 2xl:flex justify-between custom-nvabr  hidden fixed top-0 left-0 w-full bg-[#5236FF] z-50 ${props?.bgColor}`} 
        
      >
        <div>
          <Link href={"/#home"}><Image className="res-width cursor-pointer" src={Logo} width={200} alt="" /></Link>
        </div>
        <div className="menu">
          <ul className="flex space-x-8 text-white text-sm justify-center items-center">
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
            <div className="flex space-x-3">
              <Button
                buttonTitle="Login"
                className="text-white"
                buttonRoute={
                  "https://app.autoupscale.com/login"
                }
              />
              <Button
                buttonTitle="Sign up"
                className="text-white"
                buttonRoute={
                  "https://app.autoupscale.com/signup"
                }
              />
            </div>
          </ul>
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
                  className="text-white"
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
