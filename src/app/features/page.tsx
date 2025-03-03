import HeroSection from "@/components/landing-page/HeroSection/HeroSection";
import Navbar from "@/components/landing-page/navbar";
import CTA from "@/components/landing-page/CTA";
import Footer from "@/components/landing-page/footer";
import FeatureList from "@/components/landing-page/FeaturesList";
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
