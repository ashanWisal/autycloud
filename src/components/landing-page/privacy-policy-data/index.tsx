"use client";
import React, { useState } from "react";

const PrivacyPolicyData = () => {
  const [activeSection, setActiveSection] = useState(1);

  const scrollToSection = (sectionId: number) => {
    setActiveSection(sectionId);
    const element = document.getElementById(`section-${sectionId}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header Section */}
      <div className=" mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-[#5236FF] mb-6">
          Your Privacy Matters at AutyCloud
        </h1>
        <p className="text-lg text-gray-700  mx-auto leading-relaxed">
          We respect your privacy and are committed to protecting the personal information you share with us. 
          This policy explains how we collect, use, and safeguard your data when you use our website, software, and services.
        </p>
        <p className="text-sm text-gray-500 mt-4">
          Last updated: August 25, 2025
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Table of Contents - Left Panel */}
        <div className="lg:w-1/4">
          <div className="bg-gray-50 rounded-lg p-6 sticky top-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">ON THIS PAGE</h3>
            <nav className="space-y-2">
              {[
                "Information We Collect",
                "How We Use Your Information",
                "Sharing Of Information",
                "Data Storage & Security",
                "Your Rights",
                "Cookies Policy",
                "Third-Party Services",
                "Changes To This Privacy Policy"
              ].map((title, index) => (
                <button
                  key={index + 1}
                  onClick={() => scrollToSection(index + 1)}
                  className={`block w-full text-left px-3 py-2 rounded-md transition-colors ${
                    activeSection === index + 1
                      ? "bg-[#5236FF] text-white"
                      : "text-gray-600 hover:text-[#5236FF] hover:bg-gray-100"
                  }`}
                >
                  {index + 1}. {title}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content - Right Panel */}
        <div className="lg:w-3/4">
          <div className="space-y-12">
            {/* Section 1: Information We Collect */}
            <section id="section-1" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#5236FF] mb-6">
                1. Information We Collect
              </h2>
              <p className="text-gray-700 mb-6">
                We may collect the following types of information:
              </p>
              <div className="space-y-6">
                {/* First row - side by side */}
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Personal Information</h3>
                    <p className="text-gray-600">Name, email address, phone number, billing details.</p>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Business Information</h3>
                    <p className="text-gray-600">Company name, fleet details, and rental data you provide.</p>
                  </div>
                </div>
                {/* Second row - side by side */}
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Usage Data</h3>
                    <p className="text-gray-600">Log data, IP address, browser type, and interactions with our software.</p>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Cookies & Tracking</h3>
                    <p className="text-gray-600">We use cookies to improve user experience and analyze website traffic.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: How We Use Your Information */}
            <section id="section-2" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#5236FF] mb-6">
                2. How We Use Your Information
              </h2>
              <p className="text-gray-700 mb-6">
                Your information is used to:
              </p>
              <ul className="list-disc list-inside space-y-3 text-gray-600 ml-4">
                <li>Provide and improve our car rental management software.</li>
                <li>Process payments and manage subscriptions.</li>
                <li>Send updates, product news, and customer support responses.</li>
                <li>Personalize your experience and suggest features.</li>
                <li>Ensure security, prevent fraud, and comply with legal requirements.</li>
              </ul>
            </section>

            {/* Section 3: Sharing Of Information */}
            <section id="section-3" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#5236FF] mb-6">
                3. Sharing Of Information
              </h2>
              <p className="text-gray-700 mb-6">
                We do not sell your personal data. However, we may share information with:
              </p>
              <div className="space-y-6">
                {/* First row - side by side */}
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Service Providers</h3>
                    <p className="text-gray-600">For hosting, payments, analytics, and customer support.</p>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Legal Authorities</h3>
                    <p className="text-gray-600">If required by law or to protect our rights.</p>
                  </div>
                </div>
                {/* Second row - full width */}
                <div className="w-full">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Business Transfers</h3>
                  <p className="text-gray-600">In case of a merger, acquisition, or company sale.</p>
                </div>
              </div>
            </section>

            {/* Section 4: Data Storage & Security */}
            <section id="section-4" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#5236FF] mb-6">
                4. Data Storage & Security
              </h2>
              <ul className="list-disc list-inside space-y-3 text-gray-600 ml-4">
                <li>Your data is stored on secure servers with encryption.</li>
                <li>We take reasonable measures to protect against unauthorized access.</li>
                <li>Despite best practices, no system is 100% secure—use at your discretion.</li>
              </ul>
            </section>

            {/* Section 5: Your Rights */}
            <section id="section-5" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#5236FF] mb-6">
                5. Your Rights
              </h2>
              <p className="text-gray-700 mb-6">
                You have the right to:
              </p>
              <ul className="list-disc list-inside space-y-3 text-gray-600 ml-4">
                <li>Access, update, or delete your personal information.</li>
                <li>Opt out of marketing emails at any time.</li>
                <li>Request a copy of your stored data.</li>
                <li>Withdraw consent for data processing (may affect service usage).</li>
              </ul>
            </section>

            {/* Section 6: Cookies Policy */}
            <section id="section-6" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#5236FF] mb-6">
                6. Cookies Policy
              </h2>
              <ul className="list-disc list-inside space-y-3 text-gray-600 ml-4">
                <li>We use cookies for analytics, performance, and personalization.</li>
                <li>You can disable cookies in your browser settings, but some features may not work properly.</li>
              </ul>
            </section>

            {/* Section 7: Third-Party Services */}
            <section id="section-7" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#5236FF] mb-6">
                7. Third-Party Services
              </h2>
              <p className="text-gray-700">
                AutyCloud may link to third-party websites or use integrations (e.g., payment processors). 
                We are not responsible for the privacy practices of third-party providers.
              </p>
            </section>

            {/* Section 8: Changes To This Privacy Policy */}
            <section id="section-8" className="scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#5236FF] mb-6">
                8. Changes To This Privacy Policy
              </h2>
              <p className="text-gray-700">
                We may update this policy from time to time. Changes will be posted on this page with a revised &ldquo;Last Updated&rdquo; date.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyData;
