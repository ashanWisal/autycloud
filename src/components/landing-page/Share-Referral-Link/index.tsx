"use client";

import React, { useState } from "react";
import { FiCopy, FiFacebook, FiLinkedin, FiTwitter, FiCheck } from "react-icons/fi";

const ShareReferralLink = () => {
  const referralLink = "https://app.autycloud.com/signup";
  const signupLink = "https://app.autycloud.com/signup";
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(signupLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = signupLink;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Handle social media sharing
  const handleSocialShare = (platform: string) => {
    const encodedUrl = encodeURIComponent(signupLink);
    const encodedText = encodeURIComponent(`Check out AutyCloud! Sign up here: ${signupLink}`);
    
    let shareUrl = '';
    
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
        break;
      default:
        return;
    }
    
    // Open sharing dialog in a popup window
    window.open(shareUrl, '_blank', 'width=600,height=400,scrollbars=yes,resizable=yes');
  };

  const socialButtons = [
    {
      name: "Share on Facebook",
      icon: <FiFacebook />,
      bgColor: "bg-blue-600",
      hoverColor: "hover:bg-blue-700",
      platform: "facebook"
    },
    {
      name: "Share on Linkedin",
      icon: <FiLinkedin />,
      bgColor: "bg-blue-600",
      hoverColor: "hover:bg-blue-700",
      platform: "linkedin"
    },
    {
      name: "Share on X",
      icon: <FiTwitter />,
      bgColor: "bg-black",
      hoverColor: "hover:bg-gray-800",
      platform: "twitter"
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
            className={`${
              copied 
                ? 'bg-green-600 hover:bg-green-700' 
                : 'bg-[#5236FF] hover:bg-[#4A2FD8]'
            } text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center gap-2 min-w-[140px]`}
          >
            {copied ? <FiCheck /> : <FiCopy />}
            {copied ? 'Copied!' : 'Copy Link'}
          </button>
        </div>

        {/* Social Media Sharing Buttons */}
        <div className="flex flex-wrap justify-left gap-4 mb-8">
          {socialButtons.map((button, index) => (
            <button
              key={index}
              onClick={() => handleSocialShare(button.platform)}
              className={`${button.bgColor} ${button.hoverColor} text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center gap-2 cursor-pointer`}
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
