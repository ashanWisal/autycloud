import FeaturesHeroSection from "@/components/landing-page/FeaturesHeroSection/FeaturesHerosection";
import FeaturesCTA from "@/components/landing-page/features-CTA";
import Footer from "@/components/landing-page/footer";
import Navbar from "@/components/landing-page/navbar";
import SmartFeatures from "@/components/landing-page/smartfeatures";
import { Metadata } from "next";
import Accordion from "@/components/landing-page/Accordion";
import FeaturesRevenue from "@/components/landing-page/features-revenue";
import FeaturesManagement from "@/components/landing-page/features-managment";

export const metadata: Metadata = {
  title: "Auty Cloud | Vehicle Management Car Rental Software",
  description:
    "Auty Cloud offers advanced car rental management solutions to streamline your fleet, reservations, and customer interactions with ease and efficiency.",
  keywords: "vehicle management, car rental software, fleet management software, car rental vehicle tracking, rental vehicle management system, vehicle maintenance software, car rental fleet software, Auty Cloud vehicle management, car hire fleet software",
  alternates: {
    canonical: "https://www.autycloud.com/Vechicle-Car-Rental-Software",
  },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

  // 👇 Facebook / Open Graph
  openGraph: {
    type: "website",
    url: "https://www.autycloud.com/Vechicle-Car-Rental-Software",
    title: "Auty Cloud | Vehicle Management Car Rental Software",
    description:
      "Auty Cloud offers advanced car rental management solutions to streamline your fleet, reservations, and customer interactions with ease and efficiency.",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/ef9e3b2b-dab2-456f-abc7-fb07b60b8be8.jpg?token=rbDxpAisuMi5tKA2BZSwF5oB733VUKeva8-95QZrpqg&height=696&width=1200&expires=33291586865",
        width: 1200,
        height: 696,
        alt: "Vehicle Management Car Rental Software - Auty Cloud",
      },
    ],
  },

  // 👇 Twitter
  twitter: {
    card: "summary_large_image",
    title: "Auty Cloud | Vehicle Management Car Rental Software",
    description:
      "Auty Cloud offers advanced car rental management solutions to streamline your fleet, reservations, and customer interactions with ease and efficiency.",
    images: [
      "https://opengraph.b-cdn.net/production/images/ef9e3b2b-dab2-456f-abc7-fb07b60b8be8.jpg?token=rbDxpAisuMi5tKA2BZSwF5oB733VUKeva8-95QZrpqg&height=696&width=1200&expires=33291586865",
    ],
  },
};

function vechicle() {
  return (
    <div className="au-base bg-white text-black relative img-Wrapper">
      <div className="backgound-img-features relative h-[700px]">
        <Navbar />

        <div>
          <FeaturesHeroSection sectionId="featuresHero6" />
        </div>

        <div>
          <SmartFeatures featureId={7} />
        </div>
        <div>
          <FeaturesCTA ctaId={8} />
        </div>
        <div>       
          <FeaturesManagement managementId={6} />
        </div>
        <div>
          <FeaturesRevenue revenueId={6} />
        </div>
        <div>
          <FeaturesCTA ctaId={7} />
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

export default vechicle;
