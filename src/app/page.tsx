import Footer from "@/components/landing-page/footer";
import Navbar from "@/components/landing-page/navbar";
// import PaymentSubscription from "@/components/landing-page/payment-subscription";
import Head from "next/head";
// import Business from "@/components/landing-page/business";
import HeroSection from "@/components/landing-page/HeroSection/HeroSection";
import dashboard from "@/public/home-images/Hero Section Image.png";
import Image from "next/image";
import rocket from "../public/home-images/rocket.svg";
// import { useState } from "react";
import CTA from "@/components/landing-page/CTA";
import CustomerAccountManagement from "@/components/landing-page/CustomerAaccountManagement";
import GrowingCommunity from "@/components/landing-page/growingcommunity";
import ButtonSection from "@/components/landing-page/HomeButton";
import ManageReservations from "@/components/landing-page/ManageReservation";
import NewTestimonial from "@/components/landing-page/NewTestimonial";
import WhySelectAutyCloud from "@/components/landing-page/Select-AutyCloud";

const RocketIcon: React.FC = () => (
  <Image src={rocket} alt="rocket image" width={20} height={20} />
);

const Home = async () => {
  return (
    <>
      <Head>
        <title>AutyCloud - Cloud-Based CRM for Car Rental Businesses</title>
        <meta
          name="description"
          content="Improve customer experience and boost efficiency with AutyCloud's intuitive cloud-based CRM system. Automate tasks, track vehicles, generate reports, and more"
          key="desc"
        />
        <meta
          name="keywords"
          content="car rental CRM, cloud-based CRM, car rental software, fleet management, rental car software, car rental automation"
        />
      </Head>
      <div className=" au-base bg-white text-black">
        <div className="backgound-img  relative text-center">
          <Navbar />
          <HeroSection sectionId="heroSection1" />
          <ButtonSection />
          <div className="flex justify-center">
            <Image src={dashboard} alt="My Image" width={500} height={300} />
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

        {/* <Reason />
        <Boost />
        <WhyRentfly />
        <PaymentSubscription />
        <Unveil />
        <Faq />
        <Affordable />
        <Footer />
        <FacebookChat /> */}
      </div>
    </>
  );
};

export default Home;
