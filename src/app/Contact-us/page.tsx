import ContactUsForm from "@/components/landing-page/ContactForm";
import CTA from "@/components/landing-page/CTA";
import Footer from "@/components/landing-page/footer";
import HeroSection from "@/components/landing-page/HeroSection/HeroSection";
import Navbar from "@/components/landing-page/navbar";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact Us - AutyCloud",
  description:
    "Get in touch with AutyCloud for inquiries, support, or bookings. Reach us via email or phone, and we'll respond promptly to assist you.",
  alternates: {
    canonical: "https://www.autycloud.com/Contact-us",
  },
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
};

function ContactUs() {
  return (
    <div>
      <div className="backgound-img relative">
        <Navbar />
        <HeroSection sectionId="heroSection3" />
        <ContactUsForm />
        <CTA />
        <div className="mt-10">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
