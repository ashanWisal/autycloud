"use client";
import React, { useState } from "react";
import Link from "next/link";

const PrivacyPolicyCTA = () => {
  const [showEmailModal, setShowEmailModal] = useState(false);

  const emailServices = [
    {
      name: "Gmail",
      icon: "📧",
      url: "https://mail.google.com/mail/?view=cm&fs=1&to=info@autycloud.com&su=Privacy%20Policy%20Question&body=Hello%20AutyCloud%20Team,%0D%0A%0D%0AI%20have%20a%20question%20about%20your%20Privacy%20Policy.%0D%0A%0D%0APlease%20provide%20more%20details%20about%20your%20question%20below:%0D%0A%0D%0A%0D%0A%0D%0ABest%20regards,"
    },
    {
      name: "Outlook",
      icon: "📬",
      url: "https://outlook.live.com/mail/0/deeplink/compose?to=info@autycloud.com&subject=Privacy%20Policy%20Question&body=Hello%20AutyCloud%20Team,%0D%0A%0D%0AI%20have%20a%20question%20about%20your%20Privacy%20Policy.%0D%0A%0D%0APlease%20provide%20more%20details%20about%20your%20question%20below:%0D%0A%0D%0A%0D%0A%0D%0ABest%20regards,"
    },
    {
      name: "Yahoo Mail",
      icon: "📮",
      url: "https://compose.mail.yahoo.com/?to=info@autycloud.com&subject=Privacy%20Policy%20Question&body=Hello%20AutyCloud%20Team,%0D%0A%0D%0AI%20have%20a%20question%20about%20your%20Privacy%20Policy.%0D%0A%0D%0APlease%20provide%20more%20details%20about%20your%20question%20below:%0D%0A%0D%0A%0D%0A%0D%0ABest%20regards,"
    },
    {
      name: "Apple Mail",
      icon: "🍎",
      url: "mailto:info@autycloud.com?subject=Privacy%20Policy%20Question&body=Hello%20AutyCloud%20Team,%0D%0A%0D%0AI%20have%20a%20question%20about%20your%20Privacy%20Policy.%0D%0A%0D%0APlease%20provide%20more%20details%20about%20your%20question%20below:%0D%0A%0D%0A%0D%0A%0D%0ABest%20regards,"
    },
    {
      name: "Default Mail App",
      icon: "📧",
      url: "mailto:info@autycloud.com?subject=Privacy%20Policy%20Question&body=Hello%20AutyCloud%20Team,%0D%0A%0D%0AI%20have%20a%20question%20about%20your%20Privacy%20Policy.%0D%0A%0D%0APlease%20provide%20more%20details%20about%20your%20question%20below:%0D%0A%0D%0A%0D%0A%0D%0ABest%20regards,"
    }
  ];

  const handleEmailClick = () => {
    setShowEmailModal(true);
  };

  const handleServiceSelect = (serviceUrl: string) => {
    setShowEmailModal(false);
    window.open(serviceUrl, '_blank');
  };

  const handleWebsiteClick = () => {
    window.open('https://www.autycloud.com', '_blank');
  };

  return (
    <>
      <div className="bg-[#1e293b] rounded-xl p-6 md:p-8 max-w-7xl mx-auto">
        {/* Main Heading */}
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl  text-white mb-3">
            Contact Us
          </h2>
          <p className="text-white/80 text-base">
            If you have any questions about this Privacy Policy, please contact us:
          </p>
        </div>

        {/* Contact Information Fields */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 justify-center mb-6">
          {/* Email Field */}
          <div 
            className="bg-[#334155] rounded-lg p-4 flex items-center gap-3 hover:bg-[#475569] transition-colors cursor-pointer min-w-[280px]"
            onClick={handleEmailClick}
          >
            <svg 
              className="w-5 h-5 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
              />
            </svg>
            <span className="text-white font-medium">info@autycloud.com</span>
          </div>

          {/* Website Field */}
          <div 
            className="bg-[#334155] rounded-lg p-4 flex items-center gap-3 hover:bg-[#475569] transition-colors cursor-pointer min-w-[280px]"
            onClick={handleWebsiteClick}
          >
            <svg 
              className="w-5 h-5 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" 
            />
            </svg>
            <span className="text-white font-medium">www.autycloud.com</span>
          </div>
        </div>

        {/* Support Section */}
        <div className="text-center mb-6">
          <h3 className="text-xl md:text-2xl  text-white mb-3">
            Need help? Contact Support
          </h3>
          <p className="text-white">
            We&apos;re here to help with privacy questions, data requests, or account issues.
          </p>
        </div>

        {/* Call to Action Button */}
        <div className="text-center">
          <Link href="/Contact-us" target="_blank" rel="noopener noreferrer">
            <button className="bg-[#5236FF] hover:bg-[#4c2fd9] text-white  py-3 px-6 rounded-lg text-base transition-colors duration-200 transform hover:scale-105">
              Contact Support
            </button>
          </Link>
        </div>
      </div>

      {/* Email Service Selection Modal */}
      {showEmailModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Choose Email Service
              </h3>
              <button
                onClick={() => setShowEmailModal(false)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ×
              </button>
            </div>
            
            <p className="text-gray-600 mb-4">
              Select your preferred email service to contact us:
            </p>
            
            <div className="space-y-3">
              {emailServices.map((service, index) => (
                <button
                  key={index}
                  onClick={() => handleServiceSelect(service.url)}
                  className="w-full flex items-center gap-3 p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-[#5236FF] transition-colors"
                >
                  <span className="text-2xl">{service.icon}</span>
                  <span className="font-medium text-gray-700">{service.name}</span>
                </button>
              ))}
            </div>
            
            <div className="mt-4 text-center">
              <button
                onClick={() => setShowEmailModal(false)}
                className="text-gray-500 hover:text-gray-700 text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PrivacyPolicyCTA;
