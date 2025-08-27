"use client";

import React from "react";
import { motion } from "framer-motion";

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  title: string;
}

const TestimonialsSection = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      quote: "I referred 3 friends and got 30% off - it&apos;s amazing!",
      author: "Michael",
      title: "Senior Fleet Manager"
    },
    {
      id: 2,
      quote: "Free AutyCloud software after 10 referrals helped our business scale!",
      author: "David",
      title: "Car Rental Business Owner"
    },
    {
      id: 3,
      quote: "I shared AutyCloud with one rental agency, and my subscription dropped by 30%! The referral program is a game-changer.",
      author: "Jennifer",
      title: "Small Car Rental Business Owner"
    },
    {
      id: 4,
      quote: "Referring AutyCloud was simple. Within weeks, I earned free access after 10 referrals. It&apos;s saving me money and helping others too.",
      author: "Robert",
      title: "Operations Director"
    }
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#5236FF] mb-6 font-SFPRODISPLAYREGULAR">
            See How Others Are Benefiting
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              viewport={{ once: true }}
              className="bg-[#FAFAFA] rounded-[10px] p-6 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <blockquote className="text-[#1E1E1E] text-base md:text-lg leading-relaxed mb-4">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <cite className="text-sm md:text-base text-gray-600 not-italic">
                — {testimonial.author}, {testimonial.title}
              </cite>
            </motion.div>
          ))}
        </motion.div>

        {/* Call-to-Action Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#5236FF] to-[#00D4FF] rounded-[20px] p-8 md:p-12 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Ready to Start Referring
          </h3>
          <a 
            href="https://app.autycloud.com/signup" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block"
          >
            <button className="bg-white text-[#5236FF] px-8 py-4 rounded-[12px] font-semibold text-lg hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl">
              Get My Referral Link
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
