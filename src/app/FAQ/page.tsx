import HeroSection from "@/components/landing-page/HeroSection/HeroSection";
import Navbar from "@/components/landing-page/navbar";
import CTA from "@/components/landing-page/CTA";
import Footer from "@/components/landing-page/footer";
import Accordion from "@/components/landing-page/Accordion";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "FAQ's - AutyCloud",
  description: "Find answers to common questions about AutyCloud’s car rental management features, support, bookings, and more on our FAQ page.",
  alternates: {
    canonical: "https://www.autycloud.com/FAQ",
  },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
};

function Faq() {
  return (
    <div className=" au-base bg-white text-black relative img-Wrapper">
      <div className="backgound-img-features relative  h-[700px]">
        <Navbar />
        <HeroSection sectionId="heroSection5" />
      </div>
      
      
        <div className="mt-[-250px] mb-16">
        <Accordion />
        </div>
      <div className="mt-10">
        <Footer />
      </div>
    </div>
  );
}

export default Faq;
