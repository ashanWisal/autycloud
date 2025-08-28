// app/features/page.tsx or wherever Features component is located

import FeaturesHeroSection from "@/components/landing-page/FeaturesHeroSection/FeaturesHerosection";
import AboutChooseUs from "@/components/landing-page/aboutchhooseus";
import AboutUsCTA from "@/components/landing-page/aboutus-CTA";
import FeaturesManagement from "@/components/landing-page/features-managment";
import FeaturesRevenue from "@/components/landing-page/features-revenue";
import Footer from "@/components/landing-page/footer";
import Navbar from "@/components/landing-page/navbar";
import SmartFeatures from "@/components/landing-page/smartfeatures";
import { Metadata } from "next";
import FeaturesCTA from "@/components/landing-page/features-CTA";
import Image from "next/image";
import Heroseccorner from "../../public/home-images/herocornerimg.png";
import EarnReward from "@/components/landing-page/Earn-Reward";
import ReferralRewards from "@/components/landing-page/Referral-Rewards";
import ShareReferralLink from "@/components/landing-page/Share-Referral-Link";
import BenifitingReferring from "@/components/landing-page/Benifiting-referring";
import NewFaqAccordion from "@/components/landing-page/faq/NewFaqAccordion";

// Then use it in your JSX

export const metadata: Metadata = {
  title: "AutyCloud - Referral Program",
  description: "Join the AutyCloud Referral Program and earn rewards for every new customer you bring. Share AutyCloud with car rental businesses and grow together.",
  keywords: "AutyCloud referral program, referral rewards, car rental software referral, earn with referrals, AutyCloud partners, car rental business software, customer referral program",
  alternates: {
    canonical: "https://www.autycloud.com/referral",
  },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

  // 👇 Facebook / Open Graph
  openGraph: {
    type: "website",
    url: "https://www.autycloud.com/referral",
    title: "AutyCloud - Referral Program",
    description: "Join the AutyCloud Referral Program and earn rewards for every new customer you bring. Share AutyCloud with car rental businesses and grow together.",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/139a034d-c850-4548-9244-dad6ae83da1b.jpg?token=hfAQwILyOpGlg1voPGIs19G9ZbEW3T9Yp8AzhNAMtoM&height=351&width=624&expires=33291586336",
        width: 624,
        height: 351,
        alt: "AutyCloud Referral Program",
      },
    ],
  },

  // 👇 Twitter
  twitter: {
    card: "summary_large_image",
    title: "AutyCloud - Referral Program",
    description: "Join the AutyCloud Referral Program and earn rewards for every new customer you bring. Share AutyCloud with car rental businesses and grow together.",
    images: [
      "https://opengraph.b-cdn.net/production/images/139a034d-c850-4548-9244-dad6ae83da1b.jpg?token=hfAQwILyOpGlg1voPGIs19G9ZbEW3T9Yp8AzhNAMtoM&height=351&width=624&expires=33291586336",
    ],
  },
};

function Referring() { 
  return (
    <div className="au-base bg-white text-black relative img-Wrapper">
    <div className=" relative h-[400px]">
        <Navbar />
          <div className="w-full bg-white relative overflow-hidden home-page-bg">
          <FeaturesHeroSection sectionId="featuresHero9"  />
          </div>
          <div className="flex  justify-center">
            <EarnReward />
          </div>
          <div className="flex  justify-center bg-[#FAFAFA]">
            <ReferralRewards />
          </div>
          <div>
          <ShareReferralLink />
        </div>
              
        <div className="bg-[#EBEFFF]">
          <NewFaqAccordion />
        </div>

        <div className=" py-16 px-4 " >
        <BenifitingReferring />
        </div>
        
        <div>
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default Referring;
