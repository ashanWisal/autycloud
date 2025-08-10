// app/features/page.tsx or wherever Features component is located

import FeaturesHeroSection from "@/components/landing-page/FeaturesHeroSection/FeaturesHerosection";
import AboutChooseUs from "@/components/landing-page/aboutchhooseus";
import AboutUsCTA from "@/components/landing-page/aboutus-CTA";
import FeaturesManagement from "@/components/landing-page/features-managment";
import FeaturesRevenue from "@/components/landing-page/features-revenue";
import Footer from "@/components/landing-page/footer";
import Navbar from "@/components/landing-page/navbar";
import SmartFeatures from "@/components/landing-page/smartfeatures";
import { Metadata } from "next";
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

function AboutUs() { 
  return (
    <div className="au-base bg-white text-black relative img-Wrapper">
    <div className=" relative h-[400px]">
        <Navbar />

        {/* <div>
          <FeaturesHeroSection sectionId="featuresHero8" />
        </div> */}
        <div className="w-full bg-white relative overflow-hidden home-page-bg">
            <FeaturesHeroSection sectionId="featuresHero8"  />
          </div>

        <div>
          <SmartFeatures featureId={8} />
        </div>

        <div>
          <FeaturesManagement managementId={10} />
        </div>

        <div>
          <FeaturesRevenue revenueId={10} />
        </div>

        <div>
          <AboutUsCTA />
        </div>

        <div>
          <FeaturesManagement managementId={11} />
        </div>
        <div>
            <AboutChooseUs />   
        </div>

        <div>
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
