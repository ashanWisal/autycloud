import React from "react";
import {
  FiRefreshCw,
  FiClock,
  FiActivity,
  FiTrendingUp,
  FiCloud,
} from "react-icons/fi";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 
                    w-full sm:w-[48%] lg:w-[30%]">
      <div className="flex flex-col items-center text-center">
        <div className="w-12 h-12 bg-[#5236FF] rounded-full flex items-center justify-center mb-4">
          <div className="text-white text-xl">{icon}</div>
        </div>
        <h3 className="text-lg font-bold text-[#151418] mb-3">{title}</h3>
        <p className="text-sm text-[#666] leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

const WhySmartOperators = () => {
  const features = [
    {
      icon: <FiRefreshCw />,
      title: "Boost Operational Efficiency",
      description: "Manage Bookings, Vehicles, and customer data from one Platform",
    },
    {
      icon: <FiClock />,
      title: "Save Time & Reduce Manual Work",
      description: "Automate routine tasks like invoicing, reporting, and status updates",
    },
    {
      icon: <FiActivity />,
      title: "Improve Fleet Utilization",
      description: "Get real-time visibility into the vehicle status to maximize usage and reduce downtime",
    },
    {
      icon: <FiTrendingUp />,
      title: "Scaleable For Business Growth",
      description: "Whether you manage 5 or 500 cars, Auty Cloud adapts to your business needs",
    },
    {
      icon: <FiCloud />,
      title: "Easy Access",
      description: "With a Cloud-Based Platform, you can manage your rental business from anywhere",
    },
  ];

  return (
    <div className="bg-[#FAFAFA] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#5236FF] mb-6">
            Why Smart Rental Operators Choose Auty Cloud
          </h2>
          <p className="text-lg text-[#666] max-w-3xl mx-auto leading-relaxed">
            Auty Cloud delivers innovative solutions designed to future-proof your car rental business.
            Maintain a competitive edge with intelligent solutions that optimize operations and accelerate business growth.
          </p>
        </div>

        {/* Responsive Layout: Grid on mobile, Flex on larger screens */}
        <div className="flex flex-wrap justify-center gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhySmartOperators;
