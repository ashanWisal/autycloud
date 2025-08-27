import Footer from "@/components/landing-page/footer";
import Navbar from "@/components/landing-page/navbar";
import PrivacyPolicyData from "@/components/landing-page/privacy-policy-data";
import PrivacyPolicyCTA from "@/components/landing-page/privacy-policy-cta";
import React from "react";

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