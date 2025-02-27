import React from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import { testimonials } from "@/Data/data";
import quotes from "@/public/Pricing-Images/quotes.png";
import Image from "next/image";
const Testimonials = () => {
  return (
    <section className="py-12 px-4 md:px-12 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
        What Are Our Happy Users Saying
      </h2>
      <p className="text-gray-600 mt-2">
        {
          "Don't just take our word for it! Hear from our happy customers about their seamless car rental experiences with Auty Cloud."
        }
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="p-6 rounded-[24px] border border-[#F1F1F4]  text-left relative flex flex-col justify-between"
          >
            <div className="flex items-start">
              <Image src={quotes} alt="quotes" width={24} height={24} />
            </div>

            <p className="mt-4 text-[18px] font-medium leading-[27px] tracking-[0] text-[#4D4D4D]">
              {testimonial.quote}
            </p>
            <div className="w-[300 border-t border-[#F1F1F4]"></div>

            <div className="mt-6">
              <h3 className=" text-[#151418]">{testimonial.name}</h3>
              <p className="text-[16px] font-medium leading-[19.2px] tracking-[0] text-[#4D4D4D]">
                {testimonial.role}
              </p>
            </div>

            <div className="absolute top-6 right-6 flex text-[#5236FF]">
              {Array.from({ length: testimonial.rating }, (_, i) => (
                <FaStar key={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
