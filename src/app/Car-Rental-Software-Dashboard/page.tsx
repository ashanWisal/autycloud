// app/features/page.tsx or wherever Features component is located

import CTA from "@/components/landing-page/CTA";
import FeaturesHeroSection from "@/components/landing-page/FeaturesHeroSection/FeaturesHerosection";
import FeaturesManagement from "@/components/landing-page/features-managment";
import FeaturesRevenue from "@/components/landing-page/features-revenue";
import FeaturesCTA from "@/components/landing-page/features-CTA";
import RealtimeFeatures from "@/components/landing-page/realtime-features";
import StreamlineFeature from "@/components/landing-page/streamline-feature";
import Footer from "@/components/landing-page/footer";
import Navbar from "@/components/landing-page/navbar";
import SmartFeatures from "@/components/landing-page/smartfeatures";
import { Metadata } from "next";
import Faq from "@/components/landing-page/faq";
import Accordion from "@/components/landing-page/Accordion";
import HeroSection from "@/components/landing-page/HeroSection/HeroSection";

export const metadata: Metadata = {
  title: "Our Features - AutyCloud",
  description:
    "Explore AutyCloud's rental management features, including real-time booking, automated maintenance alerts, dynamic pricing, and a self-service portal.",
  alternates: {
    canonical: "https://www.autycloud.com/features",
  },
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
};

function Features() {
  return (
    <div className="au-base bg-white text-black relative img-Wrapper">
      <div className="backgound-img-features relative h-[700px]">
        <Navbar />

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
