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
  title: "Reports & Analytics - AutyCloud",
  description:
    "Transform your car rental business with comprehensive reporting tools, real-time analytics, and data-driven insights to optimize operations and drive growth.",
  alternates: {
    canonical: "https://www.autycloud.com/Reports-Car-Rental-Software",
  },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

  // 👇 Facebook / Open Graph
  openGraph: {
    type: "website",
    url: "https://www.autycloud.com/Reports-Car-Rental-Software",
    title: "Reports & Analytics - AutyCloud",
    description:
      "Transform your car rental business with comprehensive reporting tools, real-time analytics, and data-driven insights to optimize operations and drive growth.",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/3a5a42ac-6ec9-466c-a59f-7a8186fe2a64.png?token=BjYmLK151ChKi4gJoelA6KDTZ2LBVYRDaURI14mUBH8&height=725&width=1200&expires=33291587131",
        width: 1200,
        height: 725,
        alt: "Reports & Analytics - AutyCloud",
      },
    ],
  },

  // 👇 Twitter
  twitter: {
    card: "summary_large_image",
    title: "Reports & Analytics - AutyCloud",
    description:
      "Transform your car rental business with comprehensive reporting tools, real-time analytics, and data-driven insights to optimize operations and drive growth.",
    images: [
      "https://opengraph.b-cdn.net/production/images/3a5a42ac-6ec9-466c-a59f-7a8186fe2a64.png?token=BjYmLK151ChKi4gJoelA6KDTZ2LBVYRDaURI14mUBH8&height=725&width=1200&expires=33291587131",
    ],
  },
};

function Reports() {
  return (
    <div className="au-base bg-white text-black relative img-Wrapper">
      <div className="backgound-img-features relative h-[700px]">
        <Navbar />

        <div>
          <FeaturesHeroSection sectionId="featuresHero4" />
        </div>

        <div>
          <SmartFeatures featureId={5} />
        </div>
        <div>
          <FeaturesCTA ctaId={5} />
        </div>

        <div>
          <FeaturesManagement managementId={4} />
        </div>

        <div>
          <FeaturesRevenue revenueId={4} />
        </div>
        <div>
          <FeaturesCTA ctaId={6} />
        </div>

        <div>
          <SmartFeatures featureId={4} />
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

export default Reports;
