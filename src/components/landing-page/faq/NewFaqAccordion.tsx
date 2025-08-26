"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const NewFaqAccordion = () => {
  const [openItem, setOpenItem] = useState<number | null>(0);

  const faqData: FaqItem[] = [
    {
      id: 0,
      question: "How Do I Get My 30% Discount?",
      answer: "When A Business Subscribes Using Your Referral Link, You Automatically Get 30% Off Your Subscription."
    },
    {
      id: 1,
      question: "How Do I Get Free Software?",
      answer: "You can get free software by referring other businesses to AutyCloud. Each successful referral earns you credits towards your subscription."
    },
    {
      id: 2,
      question: "Who Can I Refer?",
      answer: "You can refer any car rental business, dealership, or transportation company that could benefit from our software solutions."
    },
    {
      id: 3,
      question: "Is There A Limit To The Rewards?",
      answer: "There is no limit to the rewards you can earn. The more businesses you refer, the more benefits you receive."
    }
  ];

  const toggleItem = (id: number) => {
    setOpenItem(openItem === id ? null : id);
  };

  // Animation variants matching the existing Accordion component
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const questionVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  const answerVariants: Variants = {
    hidden: { 
      height: 0, 
      opacity: 0,
      transition: {
        height: { duration: 0.3, ease: "easeInOut" },
        opacity: { duration: 0.2 }
      }
    },
    visible: { 
      height: "auto", 
      opacity: 1,
      transition: {
        height: { duration: 0.4, ease: "easeInOut" },
        opacity: { duration: 0.3, delay: 0.1 }
      }
    },
    exit: { 
      height: 0, 
      opacity: 0,
      transition: {
        height: { duration: 0.3, ease: "easeInOut" },
        opacity: { duration: 0.2 }
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="py-16 px-4 bg-[#FAFAFA]"
    >
      <div className="max-w-4xl mx-auto">
        {/* Main Title */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#5236FF] mb-6 font-SFPRODISPLAYREGULAR">
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* Accordion Container */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="bg-white rounded-[10px] shadow-lg p-6 md:p-8 border border-[#F1F1F4]"
        >
          {faqData.map((item, index) => (
            <motion.div
              key={item.id}
              variants={questionVariants}
              layout
              className="group"
            >
              <div className={`border border-[#F1F1F4] rounded-[10px] bg-white overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group-hover:scale-[1.01] ${
                index !== faqData.length - 1 ? 'mb-3' : ''
              }`}>
                <motion.div
                  onClick={() => toggleItem(item.id)}
                  className={`flex items-center justify-between cursor-pointer px-6 py-3 h-[61px] font-lato text-[18px] font-medium transition-colors duration-200 ${
                    openItem === item.id ? "text-[#5236FF]" : "text-[#1E1E1E]"
                  }`}
                  whileHover={{ backgroundColor: "rgba(82, 54, 255, 0.02)" }}
                >
                  <span className="pr-4">{item.question}</span>
                  <motion.div 
                    className="w-4 h-4"
                    animate={{ rotate: openItem === item.id ? 90 : 0 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  >
                    {openItem === item.id ? (
                      <FiChevronDown className="w-5 h-5 text-[#5236FF] transition-all duration-200" />
                    ) : (
                      <FiChevronRight className="w-5 h-5 text-gray-400 transition-all duration-200" />
                    )}
                  </motion.div>
                </motion.div>
                
                <AnimatePresence>
                  {openItem === item.id && (
                    <motion.div
                      variants={answerVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.2 }}
                        className="px-6 pb-3 text-[#1E1E1E] border-t border-[#F1F1F4] font-lato text-[16px] font-normal"
                      >
                        <div className="w-full h-px bg-gradient-to-r from-[#5236FF]/20 to-transparent mb-3"></div>
                        {item.answer}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default NewFaqAccordion;
