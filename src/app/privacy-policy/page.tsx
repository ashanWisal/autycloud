import Footer from "@/components/landing-page/footer";
import Navbar from "@/components/landing-page/navbar";
import PrivacyPolicyData from "@/components/landing-page/privacy-policy-data";
import PrivacyPolicyCTA from "@/components/landing-page/privacy-policy-cta";
import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AutyCloud-Privacy Policy",
  description: "Read AutyCloud's Privacy Policy: how we collect, use, and protect your data; cookies & analytics; third-party processors; your rights (GDPR/CCPA); contact info.",
  keywords: "AutyCloud privacy policy, data protection, GDPR, CCPA, cookies, analytics, data security, user rights, personal data, car rental software, compliance, consent",
  alternates: {
    canonical: "https://www.autycloud.com/privacy-policy",
  },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

  // 👇 Facebook / Open Graph
  openGraph: {
    type: "website",
    url: "https://www.autycloud.com/privacy-policy",
    title: "AutyCloud-Privacy Policy",
    description: "Read AutyCloud's Privacy Policy: how we collect, use, and protect your data; cookies & analytics; third-party processors; your rights (GDPR/CCPA); contact info.",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/139a034d-c850-4548-9244-dad6ae83da1b.jpg?token=hfAQwILyOpGlg1voPGIs19G9ZbEW3T9Yp8AzhNAMtoM&height=351&width=624&expires=33291586336",
        width: 624,
        height: 351,
        alt: "AutyCloud Privacy Policy",
      },
    ],
  },

  // 👇 Twitter
  twitter: {
    card: "summary_large_image",
    title: "AutyCloud-Privacy Policy",
    description: "Read AutyCloud's Privacy Policy: how we collect, use, and protect your data; cookies & analytics; third-party processors; your rights (GDPR/CCPA); contact info.",
    images: [
      "https://opengraph.b-cdn.net/production/images/139a034d-c850-4548-9244-dad6ae83da1b.jpg?token=hfAQwILyOpGlg1voPGIs19G9ZbEW3T9Yp8AzhNAMtoM&height=351&width=624&expires=33291586336",
    ],
  },
};

const PrivacyPolicy = () => {
  return (
    <div className="au-base bg-white text-black relative img-Wrapper">
      <div className="relative h-[400px]">
        <Navbar />   
        <div className="pt-28">
          <PrivacyPolicyData />
          <div className="mt-16 mb-16">
            <PrivacyPolicyCTA />
          </div>
        </div>     
        <div>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;