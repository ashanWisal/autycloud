"use client";
import React, { useState, useRef, useEffect } from "react";
import AutCloud from "../../../public/home-images/AutCloud.svg";
import Link from "next/link";
import Image from "next/image";
import Button from "../button";
import { GiHamburgerMenu, GiCancel } from "react-icons/gi";
import { IoChevronDown } from "react-icons/io5";

export interface NavbarProps {
  bgColor?: string;
}

const Navbar = (props: NavbarProps) => {
  const [mobileShow, setMobileShow] = useState<boolean>(false);
  const [featuresDropdownOpen, setFeaturesDropdownOpen] =
    useState<boolean>(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setFeaturesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const featuresMenuItems = [
    { name: "Dashboard", href: "/Car-Rental-Software-Dashboard" },
    { name: "Owner Page", href: "/Car-Owner-Rental-Software" },
    { name: "Customer Page", href: "/Customer-Management-Car-Rental-Software" },
    { name: "Vehicles", href: "/features#vehicles" },
    { name: "Reservation", href: "/features#reservation" },
    { name: "Report", href: "/features#report" },
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <nav
        className={`absolute top-12 res-pad 2xl:px-[110px] flex items-center custom-nvabr justify-between w-full home-section ${props?.bgColor}`}
      >
        {/* Logo */}
        <div className="hidden sm:hidden lg:block">
          <Link href="/">
            <Image
              src={AutCloud}
              width={220}
              alt=""
              className="cursor-pointer"
            />
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <div className="menu hidden sm:hidden lg:block">
          <ul className="!flex space-x-8 text-[#151418] justify-center items-center mb-0 font-light text-lg navbar-text">
            <li>
              <Link href="#about">About Us</Link>
            </li>

            {/* Features Dropdown */}
            <li
              className="relative group"
              ref={dropdownRef}
              onMouseEnter={() => setFeaturesDropdownOpen(true)}
              onMouseLeave={() => setFeaturesDropdownOpen(false)}
            >
              <button
                onClick={() => setFeaturesDropdownOpen(!featuresDropdownOpen)}
                className="flex items-center text-[#151418] hover:text-gray-700 transition-colors duration-200"
              >
                Features
                <IoChevronDown
                  className={`ml-1 h-4 w-4 transition-transform duration-200 ${featuresDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              {featuresDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-md border border-gray-200 py-1 z-50">
                  {featuresMenuItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors duration-150"
                      onClick={() => setFeaturesDropdownOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            <li>
              <Link href="/pricing">Pricing</Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <Link href="/Contact-us">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Desktop Right Side Buttons */}
        <div className="space-x-3 items-center font-SFPRO hidden lg:flex">
          <Button
            buttonTitle="Book a Demo"
            className="text-white bg-[#5236FF] hover:bg-[#4129CC] rounded-2xl font-light text-lg font-lato p-3 transition-colors duration-200"
            buttonRoute="/demo"
          />
          <Link
            href="https://app.autycloud.com/login"
            className="font-light text-lg text-[#151418] hover:text-gray-700 transition-colors duration-200 ml-[20px]"
          >
            Login
          </Link>
        </div>

        {/* Mobile menu toggle button */}
        <div className="lg:hidden">
          <button
            onClick={() => setMobileShow(!mobileShow)}
            className="text-[#151418] hover:text-gray-700 p-2"
          >
            {mobileShow ? (
              <GiCancel className="h-6 w-6" />
            ) : (
              <GiHamburgerMenu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navbar */}
      <nav className="lg:hidden block mt-2 bg-[#FFFFFF29]">
        <div className="px-3 py-3 flex justify-between">
          <div>
            <Image src={AutCloud} width={200} alt="" />
          </div>
          <div className="flex justify-end w-full">
            {mobileShow ? (
              <GiCancel
                onClick={() => setMobileShow(false)}
                className="text-black text-3xl"
              />
            ) : (
              <GiHamburgerMenu
                onClick={() => setMobileShow(true)}
                className="text-black text-3xl"
              />
            )}
          </div>
        </div>

        {mobileShow && (
          <div
            className="text-center w-full left-0"
            style={{ transitionDuration: ".5s" }}
          >
            <div className="menu bg-white text-black bg-opacity-25 rounded-xl">
              <ul className="grid space-y-5 p-3 text-md justify-center items-center">
                <li>
                  <Link href="/about">About Us</Link>
                </li>

                {/* Mobile Features Dropdown */}
                <li className="relative">
                  <button
                    onClick={() =>
                      setFeaturesDropdownOpen(!featuresDropdownOpen)
                    }
                    className="flex items-center justify-between w-full text-black"
                  >
                    Features
                    <IoChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${featuresDropdownOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {featuresDropdownOpen && (
                    <div className="pl-4 space-y-1 mt-2">
                      {featuresMenuItems.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="block py-1 text-sm text-gray-600 hover:text-gray-900"
                          onClick={() => {
                            setFeaturesDropdownOpen(false);
                            setMobileShow(false);
                          }}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>

                <li>
                  <Link href="/pricing">Pricing</Link>
                </li>
                <li>
                  <Link href="/blog">Blog</Link>
                </li>
                <li>
                  <Link href="/Contact-us">Contact Us</Link>
                </li>

                <Button
                  buttonTitle="Book a Demo"
                  className="text-white bg-[#5236FF] hover:bg-[#4129CC] rounded-2xl font-light text-lg font-SFPRODISPLAYREGULAR p-3 transition-colors duration-200"
                  buttonRoute="/demo"
                />
                <Button
                  buttonTitle="Login"
                  className="text-black mt-2"
                  buttonRoute="https://app.autycloud.com/login"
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
