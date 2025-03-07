import CommunityEdition from "@/components/landing-page/Community-Edition";
import CTA from "@/components/landing-page/CTA";
import Footer from "@/components/landing-page/footer";
import HeroSection from "@/components/landing-page/HeroSection/HeroSection";
import Navbar from "@/components/landing-page/navbar";
import NewTestimonial from "@/components/landing-page/NewTestimonial";
import { Metadata } from "next";
import PricingProducts from "../../components/landing-page/Pricing-Products";
export const metadata: Metadata = {
  title: "Our Pricing - AutyCloud",
  description:
    "Explore AutyCloud flexible pricing plans for car rental businesses. Select the right package to enhance vehicle management, reporting, and customer service.",
  alternates: {
    canonical: "https://www.autycloud.com/pricing",
  },
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
};

function Pricing() {
  return (
    <div>
      <div className="backgound-img relative">
        <Navbar />
        <HeroSection sectionId="heroSection2" />
      </div>
      <PricingProducts />
      <CommunityEdition />
      <NewTestimonial />
      <CTA />
      <div className="mt-10">
        <Footer />
      </div>
    </div>
  );
}

export default Pricing;
