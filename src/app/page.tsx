import Image from "next/image";
import DashboardImage from "../public/home-images/dashboard-img-1.svg";
import Dashboard from "../public/home-images/image-three.svg";
import IntregationImage from "../public/home-images/image(4).png";
import Dashboard2 from "../public/home-images/dashboard-2.png";
import DashboardColumone from "../public/home-images/cardone.svg";
import Dashboardcardtwo from "../public/home-images/cardtwo.svg";
import Dashboardthree from "../public/home-images/cardthree.svg";
import Dashboardcardfour from "../public/home-images/cardfour.svg";
import Dashboardcardfive from "../public/home-images/cardfive.svg";
import Button from "@/components/landing-page/button";
import Vos from "@/public/home-images/vos.png";
import Reporting from "../public/home-images/reporting.png";
import Task from "../public/home-images/task.png";
import FeatureIcon from "../public/home-images/feature-icon-1.png";
import FeatureBox from "@/components/landing-page/feature-box";
import Navbar from "@/components/landing-page/navbar";
import Advantages from "@/components/landing-page/advantages";
import Blog from "@/components/landing-page/blog";
import BlogImageOne from "../public/home-images/blog-1.png";
import BlogImageTwo from "../public/home-images/blog-2.png";
import BlogImageThree from "../public/home-images/blog-3.png";
import { TbMathGreater } from "react-icons/tb";
import Avtar from "../public/home-images/avtar.png";
import AvtarTwo from "../public/home-images/avtar-2.png";
import AvtarThree from "../public/home-images/avtar-3.png";
import Testimnoials from "@/components/landing-page/testimonial";
import FreeTrials from "@/components/landing-page/free-trials";
import Footer from "@/components/landing-page/footer";
import Faq from "@/components/landing-page/faq";
import PaymentSubscription from "@/components/landing-page/payment-subscription";
import FacebookChat from "./facebook-chat";
import vehicles from "../public/home-images/vehicles.png";
import Head from "next/head";
import { RocketIcon } from "@/../../svg";
import DashboardImageOne from "../public/home-images/image-one.svg";
import DashboardImagetwo from "../public/home-images/image-two.svg";
import AdvantagesColum from "@/components/landing-page/advantagesColum";
import Business from "@/components/landing-page/business";
import Reason from "@/components/landing-page/reason";
import Boost from "@/components/landing-page/boost";
import WhyRentfly from "@/components/landing-page/whyRentfly";
import Unveil from "@/components/landing-page/unviel";
import Affordable from "@/components/landing-page/affordable";

const Home = async () => {
  return (
    <>
      <Head>
        <title>AutoUpscale - Cloud-Based CRM for Car Rental Businesses</title>
        <meta
          name="description"
          content="Improve customer experience and boost efficiency with AutoUpscale's intuitive cloud-based CRM system. Automate tasks, track vehicles, generate reports, and more"
          key="desc"
        />
        <meta
          name="keywords"
          content="car rental CRM, cloud-based CRM, car rental software, fleet management, rental car software, car rental automation"
        />
      </Head>
      <div className=" au-base bg-white text-black">
        <div className="backgound-img !pb-[265px]  relative">
          <Navbar />
          <Business />
        </div>
        <Reason />
        <Boost />
        <WhyRentfly />
        <PaymentSubscription />
        <Unveil />
        <Faq />
        <Affordable />
        <Footer />
        <FacebookChat />
      </div>
    </>
  );
};

export default Home;
