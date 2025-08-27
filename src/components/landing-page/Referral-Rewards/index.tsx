import React from "react";

interface RewardCardProps {
  referralCount: string;
  title: string;
  description: string;
  tagColor: string;
  textColor: string;
}

const RewardCard: React.FC<RewardCardProps> = ({ referralCount, title, description, tagColor, textColor }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 
                    w-full sm:w-[48%] lg:w-[30%] relative">
      <div className="flex flex-col">
        {/* Referral Count Tag */}
        <div className={`${tagColor} ${textColor} text-xs font-medium px-3 py-1 rounded-full w-fit mb-4`}>
          {referralCount}
        </div>
        
        {/* Card Content */}
        <h3 className="text-xl font-bold text-[#151418] mb-3">{title}</h3>
        <p className="text-sm text-[#666] leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

const ReferralRewards = () => {
  const rewardCards = [
    {
      referralCount: "1 Referral",
      title: "30% Discount",
      description: "Unlock a 30% discount on your subscription with just one successful referral.",
      tagColor: "bg-[#eff6ff]",
      textColor: "text-[#3F4EDF]",
    },
    {
      referralCount: "3 Referrals",
      title: "50% Discount",
      description: "Refer three businesses and enjoy half off your plan.",
      tagColor: "bg-[#eff6ff]",
      textColor: "text-[#3F4EDF]",
    },
    {
      referralCount: "10 Referrals",
      title: "Full AutyCloud Access",
      description: "Hit ten referrals and your software is on us — full access, free.",
      tagColor: "bg-[#F0FDF4]",
      textColor: "text-[#38807E]",
    },
  ];

  const rewardsTable = [
    { referrals: "1 Referral", reward: "30% Discount" },
    { referrals: "3 Referrals", reward: "50% Discount" },
    { referrals: "10 Referrals", reward: "Full AutyCloud Access (Free Software)" },
  ];

  return (
    <div className="py-16 px-4">
      <div className="max-w-8xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#5236FF] mb-6">
            Your Referral Rewards
          </h2>
        </div>

        {/* Reward Cards */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {rewardCards.map((card, index) => (
            <RewardCard key={index} {...card} />
          ))}
        </div>

        {/* Rewards Summary Table */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-16">
          <div className="w-full">
            {/* Table Header */}
            <div className="grid grid-cols-2 border-b border-gray-200 pb-2 mb-2">
              <h3 className="text-lg font-semibold text-[#151418] text-left">Number of Referrals</h3>
              <h3 className="text-lg font-semibold text-[#151418] text-left">Rewards</h3>
            </div>
            
            {/* Table Rows */}
            <div className="space-y-3">
              {rewardsTable.map((row, index) => (
                <div key={index} className="grid grid-cols-2 text-lg text-[#666] py-2 border-b border-gray-200 last:border-b-0">
                  <div className="text-left">{row.referrals}</div>
                  <div className="text-left">{row.reward}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Banner Section */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-12 text-center text-white ">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Start Referring and Earning Today!
          </h3>
          <a 
            href="https://app.autycloud.com/signup" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block"
          >
            <button className="bg-white border border-purple-400 text-purple-700 font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-300 mb-4">
              Get My Referral Link
            </button>
          </a>
         
        </div>
      </div>
    </div>
  );
};

export default ReferralRewards;
