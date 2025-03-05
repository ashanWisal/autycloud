import HeroSection from "@/components/landing-page/HeroSection/HeroSection";
import PricingProducts from "../../components/landing-page/Pricing-Products";
import Navbar from "@/components/landing-page/navbar";
import CommunityEdition from "@/components/landing-page/Community-Edition";
import NewTestimonial from "@/components/landing-page/NewTestimonial";
import CTA from "@/components/landing-page/CTA";
import Footer from "@/components/landing-page/footer";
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
