"use client";
import React, { useState, useRef, useEffect } from "react";
import AutCloud from "../../../public/home-images/AutCloud.svg";
import Link from "next/link";
import Image from "next/image";
import Button from "../button";
import { GiHamburgerMenu, GiCancel } from "react-icons/gi";
import { IoChevronDown } from "react-icons/io5";

interface NavbarProps {
  bgColor?: string;
}

const Navbar: React.FC<NavbarProps> = ({ bgColor }) => {
  const [mobileShow, setMobileShow] = useState(false);
  const [featuresDropdownOpen, setFeaturesDropdownOpen] = useState(false);
  const [mobileFeaturesDropdownOpen, setMobileFeaturesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const featuresMenuItems = [
    { name: "Car Rental Software Dashboard ", href: "/Car-Rental-Software-Dashboard" },
    { name: "Car Owner Rental Software", href: "/Car-Owner-Rental-Software" },
    { name: "Customer Car Rental Software", href: "/Customer-Management-Car-Rental-Software" },
    { name: "Vehicle Management Car Rental Software", href: "/Vechicle-Car-Rental-Software" },
    { name: "Car Rental Reservation Management System", href: "/Reservation-Car-Rental-Software" },
    { name: "Reports Car Rental Software", href: "/Reports-Car-Rental-Software" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setFeaturesDropdownOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  // Close mobile dropdown when mobile menu closes
  useEffect(() => {
    if (!mobileShow) {
      setMobileFeaturesDropdownOpen(false);
    }
  }, [mobileShow]);

  // Handle dropdown hover with delay
  const handleDropdownMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setFeaturesDropdownOpen(true);
  };

  const handleDropdownMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setFeaturesDropdownOpen(false);
    }, 150); // 150ms delay to allow moving to dropdown
  };

  // Determine background color based on prop or scroll state
  const getBackgroundColor = () => {
    if (bgColor) {
      return bgColor;
    }
    return scrolled 
      ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100" 
      : "bg-white/90 backdrop-blur-sm";
  };

  return (
    <header 
      className={`w-full z-[9999] transition-all duration-300 navbar-header ${getBackgroundColor()}`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 py-4 relative navbar-container">
        {/* Logo */}
        <Link href="/" className="flex items-center group z-10">
          <div className="transition-transform duration-300 group-hover:scale-105">
            <Image src={AutCloud} width={180} alt="Auty Cloud Logo" />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2">
          <ul className="flex space-x-8 text-gray-700 items-center text-base font-medium">
            <li>
              <Link 
                href="/about-us" 
                className="relative group transition-colors duration-200 hover:text-[#5236FF]"
              >
                About Us
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#5236FF] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li
              className="relative group navbar-dropdown-item"
              ref={dropdownRef}
              onMouseEnter={handleDropdownMouseEnter}
              onMouseLeave={handleDropdownMouseLeave}
            >
              <button className="flex items-center gap-1 transition-colors duration-200 hover:text-[#5236FF] font-medium">
                Features
                <IoChevronDown
                  className={`transition-transform duration-200 ${
                    featuresDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {featuresDropdownOpen && (
                <div 
                  className="absolute top-full left-0 mt-3 bg-white border border-gray-200 rounded-xl shadow-xl w-56 z-[9999] transform opacity-100 scale-100 transition-all duration-200 navbar-dropdown navbar-dropdown-content"
                  onMouseEnter={handleDropdownMouseEnter}
                  onMouseLeave={handleDropdownMouseLeave}
                >
                  <div className="py-2">
                    {featuresMenuItems.map((item, index) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#5236FF] transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>
            {/* <li>
              <Link 
                href="/pricing" 
                className="relative group transition-colors duration-200 hover:text-[#5236FF]"
              >
                Pricing
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#5236FF] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li> */}
            <li>
              <Link 
                href="/blog" 
                className="relative group transition-colors duration-200 hover:text-[#5236FF]"
              >
                Blog
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#5236FF] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
            <li>
              <Link 
                href="/Contact-us" 
                className="relative group transition-colors duration-200 hover:text-[#5236FF]"
              >
                Contact Us
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#5236FF] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          </ul>
        </nav>

        {/* Desktop Right Side Buttons */}
        <div className="hidden lg:flex items-center space-x-4 z-10">
          <Link
            href="https://app.autycloud.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 text-base font-medium hover:text-[#5236FF] transition-colors duration-200"
          >
            Login
          </Link>
          <Button
            buttonTitle="Book a Demo"
            className="text-white bg-gradient-to-r from-[#5236FF] to-[#4129CC] hover:from-[#4129CC] hover:to-[#5236FF] rounded-lg text-base font-medium px-3 py-3 transition-all duration-300 transform hover:scale-105"
            buttonRoute="https://app.autycloud.com/signup"
          />
        </div>

        {/* Mobile Hamburger - Only one instance */}
        <button
          key="mobile-hamburger"
          className="lg:hidden text-2xl text-gray-700 hover:text-[#5236FF] transition-colors duration-200 p-2 rounded-lg hover:bg-gray-100 z-20"
          onClick={() => setMobileShow(!mobileShow)}
          aria-label="Toggle mobile menu"
        >
          {mobileShow ? <GiCancel /> : <GiHamburgerMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileShow && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg w-full">
          <div className="px-4 py-6 space-y-4">
            <ul className="space-y-4 text-base text-gray-700 font-medium">
              <li>
                <Link 
                  href="/about-us" 
                  onClick={() => setMobileShow(false)}
                  className="block py-2 hover:text-[#5236FF] transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>

              {/* Mobile Dropdown */}
              <li>
                <button
                  onClick={() => setMobileFeaturesDropdownOpen(!mobileFeaturesDropdownOpen)}
                  className="flex items-center justify-between w-full py-2 hover:text-[#5236FF] transition-colors duration-200"
                >
                  Features
                  <IoChevronDown
                    className={`ml-2 transition-transform duration-200 ${
                      mobileFeaturesDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileFeaturesDropdownOpen && (
                  <ul className="mt-2 ml-4 space-y-2 border-l-2 border-gray-200 pl-4">
                    {featuresMenuItems.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          onClick={() => {
                            setMobileFeaturesDropdownOpen(false);
                            setMobileShow(false);
                          }}
                          className="block text-sm text-gray-600 hover:text-[#5236FF] transition-colors duration-200 py-1"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li>
                <Link 
                  href="/blog" 
                  onClick={() => setMobileShow(false)}
                  className="block py-2 hover:text-[#5236FF] transition-colors duration-200"
                >
                  Blog
                </Link>
              </li>
              {/* <li>
                <Link 
                  href="/pricing" 
                  onClick={() => setMobileShow(false)}
                  className="block py-2 hover:text-[#5236FF] transition-colors duration-200"
                >
                  Pricing
                </Link>
              </li> */}
              <li>
                <Link 
                  href="/Contact-us" 
                  onClick={() => setMobileShow(false)}
                  className="block py-2 hover:text-[#5236FF] transition-colors duration-200"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
            
            <div className="pt-4 border-t border-gray-200 space-y-3">
              <Link
                href="https://app.autycloud.com/login"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileShow(false)}
                className="block w-full text-center py-3 text-gray-700 font-medium hover:text-[#5236FF] transition-colors duration-200"
              >
                Login
              </Link>
              <Button
                buttonTitle="Book a Demo"
                className="w-full text-white bg-gradient-to-r from-[#5236FF] to-[#4129CC] hover:from-[#4129CC] hover:to-[#5236FF] rounded-lg text-base font-medium py-3 transition-all duration-300"
                buttonRoute="https://app.autycloud.com/signup"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
