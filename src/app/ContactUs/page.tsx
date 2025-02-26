import ContactUsForm from "@/components/landing-page/ContactForm";
import CTA from "@/components/landing-page/CTA";
import Footer from "@/components/landing-page/footer";
import HeroSection from "@/components/landing-page/HeroSection/HeroSection";
import Navbar from "@/components/landing-page/navbar";
function ContactUs() {
    return (
      <div>
        <div className="backgound-img relative">
          <Navbar />
          <HeroSection sectionId="heroSection3" />
          <ContactUsForm />
          <CTA/>
        <div className="mt-10">
           <Footer/>
           </div>
      </div>
        </div>
        
    
    );
  }
  
  export default ContactUs;