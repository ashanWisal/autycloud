import FeaturesHeroSection from "@/components/landing-page/FeaturesHeroSection/FeaturesHerosection";
import FeaturesCTA from "@/components/landing-page/features-CTA";
import Footer from "@/components/landing-page/footer";
import Navbar from "@/components/landing-page/navbar";
import SmartFeatures from "@/components/landing-page/smartfeatures";
import { Metadata } from "next";
import Accordion from "@/components/landing-page/Accordion";
import FeaturesRevenue from "@/components/landing-page/features-revenue";
import FeaturesManagement from "@/components/landing-page/features-managment";2
export const metadata: Metadata = {
  title: "Auty Cloud | Car Rental Reservation Management Software",
  description:
    "Book smarter, not harder with AutyCloud's reservation management system. Automate bookings, track reservations in real-time, and optimize your car rental operations.",
  keywords: "car rental reservation software, car rental booking system, rental reservation management, car hire software, vehicle reservation software, car rental CRM, car rental scheduling software, rental fleet reservation, online car booking software, Auty Cloud reservation system",
  alternates: {
    canonical: "https://www.autycloud.com/Reservation-Car-Rental-Software",
  },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

  // 👇 Facebook / Open Graph
  openGraph: {
    type: "website",
    url: "https://www.autycloud.com/Reservation-Car-Rental-Software",
    title: "Auty Cloud | Car Rental Reservation Management Software",
    description:
      "Book smarter, not harder with AutyCloud's reservation management system. Automate bookings, track reservations in real-time, and optimize your car rental operations.",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/1d8f560f-9d36-43f2-b867-a93fcf9d6c84.png?token=mN-yAyNuZW-TGP89msWqVOrYT4XqDPsTICKTm0zROLw&height=725&width=1200&expires=33291586979",
        width: 1200,
        height: 725,
        alt: "Car Rental Reservation Management Software - Auty Cloud",
      },
    ],
  },

  // 👇 Twitter
  twitter: {
    card: "summary_large_image",
    title: "Auty Cloud | Car Rental Reservation Management Software",
    description:
      "Book smarter, not harder with AutyCloud's reservation management system. Automate bookings, track reservations in real-time, and optimize your car rental operations.",
    images: [
      "https://opengraph.b-cdn.net/production/images/1d8f560f-9d36-43f2-b867-a93fcf9d6c84.png?token=mN-yAyNuZW-TGP89msWqVOrYT4XqDPsTICKTm0zROLw&height=725&width=1200&expires=33291586979",
    ],
  },
};

function ReservationManagement() {
  return (
    <div className="au-base bg-white text-black relative img-Wrapper">
      <div className="backgound-img-features relative h-[700px]">
        <Navbar />

        <div>
          <FeaturesHeroSection sectionId="featuresHero5" />
        </div>

        <div>
          <SmartFeatures featureId={6} />
        </div>
        <div>
          <FeaturesCTA ctaId={7} />
        </div>

        <div>
          <FeaturesManagement managementId={5} />   
        </div>

        <div>
          <FeaturesRevenue revenueId={5} />
        </div>
        <div>
          <FeaturesCTA ctaId={6} />
        </div>

        <div>
          <SmartFeatures featureId={4} />
        </div>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="mt-12 sm:mt-10 lg:mt-12">
            <h1 className="font-lato font-bold text-[28px] sm:text-[36px] lg:text-[48px] text-center leading-[120%] text-[#5236FF] capitalize mb-4 sm:mb-6 px-4 sm:px-6 lg:px-8">
              Frequently Asked Questions
            </h1>
            <p className="font-lato font-normal text-[14px] sm:text-[16px] leading-[140%] sm:leading-[120%] text-[#1E1E1E] text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
              Have questions or need assistance? We&apos;re here to help! Reach
              out to us for inquiries, bookings, or support, and our team will
              get back to you as soon as possible
            </p>
          </div>
          <div className="px-4 mb-10 sm:px-6 lg:px-8">
            <Accordion />
          </div>
        </div>
        <div>
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default ReservationManagement;
