"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from "@/components/landing-page/navbar";
// import PaymentSubscription from "@/components/landing-page/payment-subscription";
// import Business from "@/components/landing-page/business";
import HeroSection from "@/components/landing-page/HeroSection/HeroSection";
// import { useState } from "react";
import CTA from "@/components/landing-page/CTA";
import CustomerAccountManagement from "@/components/landing-page/CustomerAaccountManagement";
import Footer from "@/components/landing-page/footer";
import GrowingCommunity from "@/components/landing-page/growingcommunity";
import ButtonSection from "@/components/landing-page/HomeButton";
import ManageReservations from "@/components/landing-page/ManageReservation";
import NewTestimonial from "@/components/landing-page/NewTestimonial";
import WhySelectAutyCloud from "@/components/landing-page/Select-AutyCloud";
import dashboard from "@/public/home-images/Hero Section Image.png";
import { Metadata } from "next";
import Head from "next/head";
import Image from "next/image";
import rocket from "../public/home-images/rocket.svg";
import { QueryProvider } from "@/components/query-client/QueryClient";

const RocketIcon: React.FC = () => (
  <Image src={rocket} alt="rocket image" width={20} height={20} />
);
// export const metadata: Metadata = {
//   title: "AutyCloud - Car Rental Management & CRM Solutions",
//   description:
//     "Boost your car rental business with AutyCloud’s all-in-one management software and CRM. Streamline operations, manage reservations, and grow faster.",
//   alternates: {
//     canonical: "https://www.autycloud.com/",
//   },
//   robots:
//     "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
// };

const Home = () => {
  return (
   

      <>
        
        <div className="au-base bg-white text-black">
          <div className="backgound-img relative text-center">
            <Navbar />
            <HeroSection sectionId="heroSection1" />
            <ButtonSection />
            <div className="flex justify-center mt-20">
              <Image src={dashboard} alt="My Image" width={1100} />
            </div>
          </div>
          <GrowingCommunity />
          <WhySelectAutyCloud />
          <ManageReservations />
          <CustomerAccountManagement />
          <NewTestimonial />
          <CTA />
          <div className="mt-10">
            <Footer />
          </div>
        </div>
      </>
  // </QueryProvider>
  );
};

export default Home;
