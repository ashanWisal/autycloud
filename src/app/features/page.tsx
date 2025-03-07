import CTA from "@/components/landing-page/CTA";
import FeatureList from "@/components/landing-page/FeaturesList";
import Footer from "@/components/landing-page/footer";
import HeroSection from "@/components/landing-page/HeroSection/HeroSection";
import Navbar from "@/components/landing-page/navbar";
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

function Features() {
  return (
    <div className=" au-base bg-white text-black relative img-Wrapper">
      <div className="backgound-img-features relative  h-[700px]">
        <Navbar />
        <HeroSection sectionId="heroSection4" />
      </div>
      <FeatureList />
      <CTA />
      <div className="mt-10">
        <Footer />
      </div>
    </div>
  );
}

export default Features;
