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
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

  // 👇 Facebook / Open Graph
  openGraph: {
    type: "website",
    url: "https://www.autycloud.com/pricing",
    title: "Auty Cloud | Pricing",
    description:
      "Explore Auty Cloud's flexible and affordable pricing plans designed for car rental businesses of all sizes. Start your free trial today—no credit card needed.",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/b8088264-6861-437a-93fd-388be3e916d5.png?token=mNnUu4a3h1J3Jmy78t4lCJkMQFL7R3JHyjhXQKkgJdQ&height=680&width=1200&expires=33291587228",
        width: 1200,
        height: 680,
        alt: "Auty Cloud Pricing Plans",
      },
    ],
  },

  // 👇 Twitter
  twitter: {
    card: "summary_large_image",
    title: "Auty Cloud | Pricing",
    description:
      "Explore Auty Cloud's flexible and affordable pricing plans designed for car rental businesses of all sizes. Start your free trial today—no credit card needed.",
    images: [
      "https://opengraph.b-cdn.net/production/images/b8088264-6861-437a-93fd-388be3e916d5.png?token=mNnUu4a3h1J3Jmy78t4lCJkMQFL7R3JHyjhXQKkgJdQ&height=680&width=1200&expires=33291587228",
    ],
  },
};

function Pricing() {
  return (
    <div>
      <div className="relative">
        <Navbar />
        <HeroSection sectionId="heroSection2" />
      </div>
      {/* <PricingProducts /> */}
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
