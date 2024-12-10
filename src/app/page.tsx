
import Navbar from "@/components/landing-page/navbar";
import Footer from "@/components/landing-page/footer";
import Faq from "@/components/landing-page/faq";
import PaymentSubscription from "@/components/landing-page/payment-subscription";
import FacebookChat from "./facebook-chat";
import Head from "next/head";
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
