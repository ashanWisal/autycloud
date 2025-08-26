"use client";

import React from "react";
import { FiCopy, FiFacebook, FiLinkedin, FiTwitter } from "react-icons/fi";

const ShareReferralLink = () => {
  const referralLink = "https://autycloud.com/r/your-code";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    // You can add a toast notification here
  };

  const socialButtons = [
    {
      name: "Share on Facebook",
      icon: <FiFacebook />,
      bgColor: "bg-blue-600",
      hoverColor: "hover:bg-blue-700",
    },
    {
      name: "Share on Linkedin",
      icon: <FiLinkedin />,
      bgColor: "bg-blue-600",
      hoverColor: "hover:bg-blue-700",
    },
    {
      name: "Share on X",
      icon: <FiTwitter />,
      bgColor: "bg-black",
      hoverColor: "hover:bg-gray-800",
    },
  ];

  return (
    <div className="py-16 px-4 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#5236FF] mb-6">
            Easy Ways to Share Your Referral Link
          </h2>
        </div>

        {/* Referral Link Input and Copy Button */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <div className="flex-1">
            <input
              type="text"
              value={referralLink}
              readOnly
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#5236FF] focus:border-transparent"
              placeholder="Your referral link will appear here"
            />
          </div>
          <button
            onClick={handleCopyLink}
            className="bg-[#5236FF] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#4A2FD8] transition-colors duration-300 flex items-center justify-center gap-2 min-w-[140px]"
          >
            <FiCopy />
            Copy Link
          </button>
        </div>

        {/* Social Media Sharing Buttons */}
        <div className="flex flex-wrap justify-left gap-4 mb-8">
          {socialButtons.map((button, index) => (
            <button
              key={index}
              className={`${button.bgColor} ${button.hoverColor} text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center gap-2`}
            >
              {button.icon}
              {button.name}
            </button>
          ))}
        </div>

        {/* Tip Section */}
        <div className="text-left">
          <p className="text-gray-600 text-sm">
            Tip: personalize your message for better conversions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ShareReferralLink;
