// app/features/page.tsx or wherever Features component is located

import Accordion from "@/components/landing-page/Accordion";
import FeaturesHeroSection from "@/components/landing-page/FeaturesHeroSection/FeaturesHerosection";
import FeaturesCTA from "@/components/landing-page/features-CTA";
import FeaturesManagement from "@/components/landing-page/features-managment";
import FeaturesRevenue from "@/components/landing-page/features-revenue";
import Footer from "@/components/landing-page/footer";
import Navbar from "@/components/landing-page/navbar";
import RealtimeFeatures from "@/components/landing-page/realtime-features";
import SmartFeatures from "@/components/landing-page/smartfeatures";
import StreamlineFeature from "@/components/landing-page/streamline-feature";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Auty Cloud | Car Rental Software Dashboard for Smarter Fleet Management",
  description:
    "Monitor reservations, track vehicles, and manage earnings in real time with Auty Cloud's smart car rental software dashboard.",
  keywords: "car rental software dashboard, vehicle rental dashboard, car booking dashboard, fleet management system, rental management dashboard, car rental analytics, car rental reporting tools, rental software admin panel, Auty Cloud dashboard, car hire dashboard",
  alternates: {
    canonical: "https://www.autycloud.com/Car-Rental-Software-Dashboard",
  },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

  // 👇 Facebook / Open Graph
  openGraph: {
    type: "website",
    url: "https://www.autycloud.com/Car-Rental-Software-Dashboard",
    title: "Auty Cloud | Car Rental Software Dashboard for Smarter Fleet Management",
    description:
      "Monitor reservations, track vehicles, and manage earnings in real time with Auty Cloud's smart car rental software dashboard.",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/224866f3-9a4a-4473-bd09-b97b199872cc.png?token=RFpXEVNxVUJhFkVDTM2wzSBDV5PuncD-YM8poGf_Ai0&height=725&width=1200&expires=33291586475",
        width: 1200,
        height: 725,
        alt: "Car Rental Software Dashboard - Auty Cloud",
      },
    ],
  },

  // 👇 Twitter
  twitter: {
    card: "summary_large_image",
    title: "Auty Cloud | Car Rental Software Dashboard for Smarter Fleet Management",
    description:
      "Monitor reservations, track vehicles, and manage earnings in real time with Auty Cloud's smart car rental software dashboard.",
    images: [
      "https://opengraph.b-cdn.net/production/images/224866f3-9a4a-4473-bd09-b97b199872cc.png?token=RFpXEVNxVUJhFkVDTM2wzSBDV5PuncD-YM8poGf_Ai0&height=725&width=1200&expires=33291586475",
    ],
  },
};

function Features() { 
  return (
    <div className="au-base bg-white text-black relative img-Wrapper">
      <div className=" relative h-[700px]">
        <Navbar/>

        <div>
          <FeaturesHeroSection sectionId="featuresHero1" />
        </div>

        <div>
          <SmartFeatures featureId={1} />
        </div>

        <div>
          <FeaturesManagement managementId={1} />
        </div>

        <div>
          <FeaturesRevenue revenueId={1} />
        </div>

        <div>
          <FeaturesCTA />
        </div>

        <div>
          <RealtimeFeatures />
        </div>

        <div>
          <StreamlineFeature />
        </div>

        <div>
          <SmartFeatures featureId={2} />
        </div>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="mt-12 sm:mt-10 lg:mt-12">
            <h1 className="font-lato font-bold text-[28px] sm:text-[36px] lg:text-[48px] text-center leading-[120%] text-[#5236FF] capitalize mb-4 sm:mb-6 px-4 sm:px-6 lg:px-8">
              Frequently Asked Questions
            </h1>
            <p className="font-lato font-normal text-[14px] sm:text-[16px] leading-[140%] sm:leading-[120%] text-[#1E1E1E] text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
              Have questions or need assistance? We&apos;re here to help! Reach
              out to us for inquiries, bookings, or support, and our team will
              get back to you as soon as possible
            </p>
          </div>
          <div className="px-4 mb-10 sm:px-6 lg:px-8">
            <Accordion />
          </div>
        </div>
        <div>
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default Features;
