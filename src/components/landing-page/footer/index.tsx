import Image from "next/image";
import React from "react";
import FooterLogo from "../../../public/home-images/footer-logo.png";
import Mail from "../../../public/home-images/mail.svg";
import Twitter from "../../../public/home-images/twitter.svg";
import Instagram from "../../../public/home-images/instagram.svg";
import Telegram from "../../../public/home-images/telegram.svg";
import Link from "next/link";
import Logo from "../../../public/home-images/Rentfly-logo.png";
import Rent_logo from "../../../public/home-images/Rent_logo.png"
const Footer = () => {
  return (
    <>
      <div className="py-5 custom-radial-color font-SFPRODISPLAYREGULAR">
        <div className="lg:mx-40 mx-8 ml-40 pl-8 ">
          <div className="lg:flex lg:space-y-0 space-y-5 ">
            <div className="lg:w-1/2 ">
              <Link href={"/#home"}><Image src={Rent_logo} width={220} alt="" className="cursor-pointer" /></Link>
              <div className="mt-4 text-gray-400 ">
                Are you an employer? Give your teams freedom and choice. Our
                simple subscription gives businesses a way to create a flexible,
                inclusive, comprehensive, engaging, cost-effective support
                programme.
              </div>
            </div>
            <div className="lg:w-1/2 lg:pl-5 font-SFPRODISPLAYREGULAR">
              <div className="flex">
                <div className="w-1/2">
                  <ul className="text-gray-300 flex flex-col justify-center space-y-3">
               

                    <li>
                      <Link href={"/#pricing"}>Pricing</Link>
                    </li>
                   
                    <li>
                      <Link href={"/#fetures"}>Features</Link>
                    </li>
                    <li>
                      <Link href={"/#services"}>Services</Link>
                    </li>
                  </ul>
                </div>
                <div className="w-1/2">
                  <ul className="text-gray-300 flex flex-col justify-center space-y-3">
               
                  <li>
                      <Link href={"/blog"}>Blog</Link>
                    </li>
                    <li>
                      <Link href={"/#faqs"}>FAQs</Link>
                    </li>
                    <li>
                      <Link href={"/term-condition"}>Terms & Conditions</Link>
                    </li>
                    <li>
                      <Link href={"/privacy-policy"}>Privacy Policy</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="my-3">
            <hr className="bg-white h-[2px]" />
          </div>
          <div className="lg:flex lg:justify-between lg:space-y-0 space-y-4 lg:text-left text-center text-gray-400">
            <div>© 2024 Auto UpScale  | All rights reserved.</div>
            {/* <div className="flex lg:justify-start justify-center space-x-3"> 
            <Image  className="mx-1" src={Twitter} alt="Mail"/>
            <Image  className="mx-1" src={Instagram} alt="Mail"/>
            <Image  className="mx-1" src={Telegram} alt="Mail"/>
            </div> */}
            <a href="mailto:support@autoupscale.com" className="flex lg:justify-start justify-center mr-9"><Image  className="mx-1 cursor-pointer" src={Mail} alt="Mail"/> support@autoupscale.com</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
