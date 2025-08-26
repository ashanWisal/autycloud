import React from "react";
import {
  FiShare2,
  FiUsers,
  FiGift,
} from "react-icons/fi";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-[#FAFAFA] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 w-full sm:w-[48%] lg:w-[30%]">
      <div className="flex flex-col items-center text-center">
        <div className="w-12 h-12 bg-[#5236FF] rounded-full flex items-center justify-center mb-4">
          <div className="text-white text-xl">{icon}</div>
        </div>
        <h3 className="text-lg font-bold text-[#5236FF] mb-3">{title}</h3>
        <p className="text-sm text-[#666] leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

const EarnReward = () => {
  const features = [
    {
      icon: <FiShare2 />,
      title: "Share Your Referral Link",
      description: "Copy your unique link and send it to other businesses.",
    },
    {
      icon: <FiUsers />,
      title: "Your Friend Subscribes",
      description: "When a business signs up, they count as your referral.",
    },
    {
      icon: <FiGift />,
      title: "Claim Your Reward",
      description: "Get 30% off for 1 referral, 50% off for 3 referrals, and full software access for 10 referrals.",
    },
  ];

  return (
    <div className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#5236FF] mb-6">
          How You Can Earn Rewards
          </h2>
          <p className="text-lg text-[#666] max-w-3xl mx-auto leading-relaxed">
          Share → Sign Up → Reward. It&apos;s that simple.
          </p>
        </div>

        {/* Responsive Layout: Grid on mobile, Flex on larger screens */}
        <div className="flex  flex-wrap justify-center gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default EarnReward;
