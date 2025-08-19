import ContactUsForm from "@/components/landing-page/ContactForm";
import CTA from "@/components/landing-page/CTA";
import Footer from "@/components/landing-page/footer";
import HeroSection from "@/components/landing-page/HeroSection/HeroSection";
import Navbar from "@/components/landing-page/navbar";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact Autycloud – Get in Touch for Cloud Solutions",
  description:
    "Have questions or need help? Contact Autycloud's expert team for fast support, cloud solutions, and personalized service. Reach out today!",
  keywords: "Autycloud contact, cloud support, cloud solutions, get in touch, Autycloud help",
  alternates: {
    canonical: "https://www.autycloud.com/Contact-us",
  },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

  // 👇 Facebook / Open Graph
  openGraph: {
    type: "website",
    url: "https://www.autycloud.com/Contact-us",
    title: "Contact Autycloud – Get in Touch for Cloud Solutions",
    description:
      "Have questions or need help? Contact Autycloud's expert team for fast support, cloud solutions, and personalized service. Reach out today!",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/beee017d-f906-4216-980b-776e5d429dd9.png?token=VwkJUZ6EpdMDrbfDh2o3CPUnTlpnmYg9RtZShLZBALk&height=475&width=445&expires=33291587391",
        width: 445,
        height: 475,
        alt: "Contact Autycloud - Get Support",
      },
    ],
  },

  // 👇 Twitter
  twitter: {
    card: "summary_large_image",
    title: "Contact Autycloud – Get in Touch for Cloud Solutions",
    description:
      "Have questions or need help? Contact Autycloud's expert team for fast support, cloud solutions, and personalized service. Reach out today!",
    images: [
      "https://opengraph.b-cdn.net/production/images/beee017d-f906-4216-980b-776e5d429dd9.png?token=VwkJUZ6EpdMDrbfDh2o3CPUnTlpnmYg9RtZShLZBALk&height=475&width=445&expires=33291587391",
    ],
  },
};

function ContactUs() {
  return (
    <div>
      <div className=" relative">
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
