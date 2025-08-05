import React from "react";
import { testimonialsData } from "@/Data/data";
import testimonialBg from "../../../public/home-images/testimonial-bg.png";

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
  company: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  name,
  title,
  company,
}) => {
  return (
    <div className="bg-white flex flex-col items-center text-center rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 w-full sm:w-[48%] lg:w-[31%]">
      <div className="mb-4 flex justify-center">
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-[#5236FF]"
        >
          <path
            d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"
            fill="currentColor"
          />
        </svg>
      </div>

      <p className="text-[#4D4D4D] text-base leading-relaxed mb-4 font-lato">
        {quote}
      </p>

      <div className="mt-2">
        <p className="font-bold text-[#5236FF] text-sm mb-1 font-lato">
          {name}
        </p>
        <p className="text-[#4D4D4D] text-sm font-lato">
          {title}, {company}
        </p>
      </div>
    </div>
  );
};

const TestimonialsSection: React.FC = () => {
  return (
    <section
      className="py-16 px-4 relative overflow-hidden w-full bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: `url(${testimonialBg.src})`,
        backgroundBlendMode: 'multiply',
        backgroundColor: 'rgba(235, 239, 255, 0.95)'
      }}
    >
      {/* Background overlay with stronger opacity */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundColor: "rgba(235, 239, 255, 0.85)",
        }}
      ></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#5236FF] mb-4 font-lato">
            What Our Satisfied Users Are Saying
          </h2>
          <p className="text-lg text-[#4D4D4D] max-w-2xl mx-auto font-lato">
            Discover why leading rental operators trust AutyCloud to streamline
            their operations.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 justify-start items-start">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              title={testimonial.title}
              company={testimonial.company}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
