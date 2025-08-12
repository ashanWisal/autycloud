import CommunityEdition from "@/components/landing-page/Community-Edition";
import CTA from "@/components/landing-page/CTA";
import Footer from "@/components/landing-page/footer";
import HeroSection from "@/components/landing-page/HeroSection/HeroSection";
import Navbar from "@/components/landing-page/navbar";
import NewTestimonial from "@/components/landing-page/NewTestimonial";
import { Metadata } from "next";
import PricingProducts from "../../components/landing-page/Pricing-Products";
export const metadata: Metadata = {
  title: "Auty Cloud | Pricing",
  description:
    "Explore Auty Cloud's flexible and affordable pricing plans designed for car rental businesses of all sizes. Start your free trial today—no credit card needed.",
  keywords: "car rental software pricing, Auty Cloud pricing, rental software cost, car hire software plans, vehicle rental software pricing, affordable car rental management software, car rental software subscription",
  alternates: {
    canonical: "https://www.autycloud.com/pricing",
  },
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
};

function Pricing() {
  return (
    <div>
      <div className="relative">
        <Navbar />
        <HeroSection sectionId="heroSection2" />
      </div>
      <PricingProducts />
      <CommunityEdition />
      {/* <NewTestimonial />
      <CTA /> */}
      <div className="mt-10">
        <Footer />
      </div>
    </div>
  );
}

export default Pricing;
