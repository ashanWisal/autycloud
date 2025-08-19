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
  title: "Auty Cloud | Car Owner Rental Software for Smarter Fleet Management",
  description:
    "Auty Cloud's Car Owner Rental Software helps rental businesses efficiently manage vehicle owners, track ownership data, and streamline fleet operations from one platform.",
  keywords: "car owner rental software, vehicle owner management, car rental owner tracking, rental fleet owner software, car rental software, Auty Cloud, car rental management, car hire owner software, owner dashboard rental system, rental business software",
  alternates: {
    canonical: "https://www.autycloud.com/Car-Owner-Rental-Software",
  },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

  // 👇 Facebook / Open Graph
  openGraph: {
    type: "website",
    url: "https://www.autycloud.com/Car-Owner-Rental-Software",
    title: "Auty Cloud | Car Owner Rental Software for Smarter Fleet Management",
    description:
      "Auty Cloud's Car Owner Rental Software helps rental businesses efficiently manage vehicle owners, track ownership data, and streamline fleet operations from one platform.",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/389d9b9e-81fd-4171-9ce8-3550b3acfad2.png?token=khLQz54foVQtLc1ThI6ZPwr6bHg0E_yr5xZRDHSwcNQ&height=725&width=1200&expires=33291586662",
        width: 1200,
        height: 725,
        alt: "Car Owner Rental Software - Auty Cloud",
      },
    ],
  },

  // 👇 Twitter
  twitter: {
    card: "summary_large_image",
    title: "Auty Cloud | Car Owner Rental Software for Smarter Fleet Management",
    description:
      "Auty Cloud's Car Owner Rental Software helps rental businesses efficiently manage vehicle owners, track ownership data, and streamline fleet operations from one platform.",
    images: [
      "https://opengraph.b-cdn.net/production/images/389d9b9e-81fd-4171-9ce8-3550b3acfad2.png?token=khLQz54foVQtLc1ThI6ZPwr6bHg0E_yr5xZRDHSwcNQ&height=725&width=1200&expires=33291586662",
    ],
  },
};

function Features() {
  return (
    <div className="au-base bg-white text-black relative img-Wrapper">
      <div className="backgound-img-features relative h-[700px]">
        <Navbar />

        <div>
          <FeaturesHeroSection sectionId="featuresHero3" />
        </div>

        <div>
          <SmartFeatures featureId={3} />
        </div>
        <div>
          <FeaturesCTA ctaId={3} />
        </div>
        <div>
          <FeaturesManagement managementId={3} />
        </div>
        <div>
          <FeaturesRevenue revenueId={3} />
        </div>
        <div>
          <FeaturesCTA ctaId={4} />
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

export default Features;
