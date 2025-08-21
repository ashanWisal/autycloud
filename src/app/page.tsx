import Accordion from "@/components/landing-page/Accordion";
import FeaturesManagement from "@/components/landing-page/features-managment";
import FeaturesRevenue from "@/components/landing-page/features-revenue";
import FeaturesHeroSection from "@/components/landing-page/FeaturesHeroSection/FeaturesHerosection";
import Footer from "@/components/landing-page/footer";
import GrowingCommunity from "@/components/landing-page/growingcommunity";
import Navbar from "@/components/landing-page/navbar";
import TestimonialsSection from "@/components/landing-page/testimonials-section";
import WhySmartOperators from "@/components/landing-page/WhySmartOperators";
import type { Metadata } from "next";
import Image from "next/image";
import Heroseccorner from "../public/home-images/herocornerimg.png";
import CarRentalModal from "@/components/landing-page/carmodal";

export const metadata: Metadata = {
  title: "Auty Cloud | Smart Car Rental Management & CRM Software",
  description:
    "Auty Cloud offers smart car rental management and CRM solutions to streamline bookings, monitor fleets, and enhance customer experience—all in one platform.",
  keywords:
    "car rental software, car rental software Australia, car hire rental software, software for car rental companies, car rental software reviews, car rental business software, best car rental software, car rental booking software, car rental fleet management software, car rental management software",
  alternates: {
    canonical: "https://www.autycloud.com/",
  },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

  // 👇 Facebook / Open Graph
  openGraph: {
    type: "website",
    url: "https://www.autycloud.com/",
    title: "Auty Cloud | Smart Car Rental Management & CRM Software",
    description:
      "Auty Cloud offers smart car rental management and CRM solutions to streamline bookings, monitor fleets, and enhance customer experience—all in one platform.",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/8cf7ad56-994b-487d-9ad3-4346a0b9a382.png?token=sD8mzcAPY-yLNiUXGqUQ6DG61yNPPprh4-KCISQ66CQ&height=1200&width=1200&expires=33291585650",
        width: 1200,
        height: 1200,
        alt: "Auty Cloud",
      },
    ],
  },

  // 👇 Twitter
  twitter: {
    card: "summary_large_image",
    title: "Auty Cloud | Smart Car Rental Management & CRM Software",
    description:
      "Auty Cloud offers smart car rental management and CRM solutions to streamline bookings, monitor fleets, and enhance customer experience—all in one platform.",
    images: [
      "https://opengraph.b-cdn.net/production/images/8cf7ad56-994b-487d-9ad3-4346a0b9a382.png?token=sD8mzcAPY-yLNiUXGqUQ6DG61yNPPprh4-KCISQ66CQ&height=1200&width=1200&expires=33291585650",
    ],
  },
};


const Home = async () => {
  return (
    <>
      <div className="au-base bg-white text-black relative">
        <CarRentalModal />
        {/* Hero Section with Background */}
        <div className="backgound-img-features relative">
          <Navbar />
          <div className="w-full bg-white relative overflow-hidden home-page-bg">
            <FeaturesHeroSection sectionId="featuresHero7" />
            <div className="absolute bottom-0 left-0 px-4 sm:px-6 md:px-10 z-0 hidden sm:block">
              <Image
                src={Heroseccorner}
                alt="Decorative Arc"
                width={120}
                height={120}
                className="transform"
              />
            </div>
          </div>

          <div className="flex bg-[#FAFAFA] justify-center  mb-20">
            <WhySmartOperators />
          </div>
        </div>

        {/* Growing Community Section - Now properly positioned outside the background container */}
        <div className="w-full bg-white">
          <GrowingCommunity />
        </div>

        <div>
          <FeaturesManagement managementId={7} />
        </div>

        <div>
          <FeaturesRevenue revenueId={7} />
        </div>
        <div>
          <FeaturesManagement managementId={8} />
        </div>
        <div>
          <FeaturesRevenue revenueId={8} />
        </div>
        <div>
          <FeaturesManagement managementId={9} />
        </div>
        <div>
          <FeaturesRevenue revenueId={9} />
        </div>
        <div>
          <TestimonialsSection />
        </div>
        <div className="px-4 bg-[#EBEFFF] sm:px-6 lg:px-8">
          <div className=" !bg-[#EBEFFF]">
            <h1 className="font-lato pt-10 font-bold text-[28px] sm:text-[36px] lg:text-[48px] text-center leading-[120%] text-[#5236FF] capitalize mb-4 sm:mb-6 px-4 sm:px-6 lg:px-8">
              Frequently Asked Questions
            </h1>
            <p className="font-lato font-normal text-[14px] sm:text-[16px] leading-[140%] sm:leading-[120%] text-[#1E1E1E] text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
              Have questions or need assistance? We&apos;re here to help! Reach
              out to us for inquiries, bookings, or support, and our team will
              get back to you as soon as possible
            </p>
          </div>
          <div className="px-4  sm:px-6 lg:px-8">
            <Accordion />
          </div>
        </div>
        {/* Footer */}
        <div className="w-full bg-white">
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Home;
