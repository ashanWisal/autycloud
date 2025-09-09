"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { categories, questionsData } from "@/Data/data";
import ArrowIcon from "../../../public/FAQ-Images/FAQArrow.svg";
import FAQPlusIcon from "../../../public/FAQ-Images/FAQ-Plus.svg";
import FAQMinusIcon from "../../../public/FAQ-Images/FAQ-Minus.svg";

const Accordion = () => {
  const [selectedCategory, setSelectedCategory] = useState<number>(0);
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);

  const handleCategoryClick = (index: number) => {
    setSelectedCategory(index);
    setSelectedQuestion(null);
  };

  const handleQuestionClick = (index: number) => {
    setSelectedQuestion(selectedQuestion === index ? null : index);
  };

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const categoryVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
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
      className="relative w-full max-w-7xl mx-auto flex flex-col lg:flex-row rounded-lg p-2 sm:p-4 lg:p-6 space-y-3 sm:space-y-4 lg:space-y-0 lg:space-x-6"
    >
      {/* Categories Section */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full lg:w-[40%] space-y-2 sm:space-y-3 lg:space-y-4"
      >
        {categories.map((category, index) => (
          <motion.div
            key={index}
            variants={categoryVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleCategoryClick(index)}
            className={`flex items-center justify-between cursor-pointer transition-all duration-300 border border-[#F1F1F4] rounded-[8px] sm:rounded-[10px] px-3 sm:px-4 lg:px-6 py-2 sm:py-3 min-h-[44px] sm:min-h-[48px] ${
              selectedCategory === index
                ? "bg-white text-[#5236FF] font-semibold shadow-lg shadow-[#5236FF]/20"
                : "bg-white text-[#1E1E1E] font-medium hover:shadow-md hover:border-[#5236FF]/30"
            }`}
          >
            <span className="font-lato text-[14px] sm:text-[15px] lg:text-[16px] leading-tight pr-2">{category}</span>
            <motion.div 
              className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0"
              animate={{ rotate: selectedCategory === index ? 90 : 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
              <Image
                src={ArrowIcon}
                alt="Arrow Icon"
                width={7}
                height={7}
                className="transition-colors duration-200 w-full h-full"
              />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Questions Section */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full lg:w-[60%] space-y-2 sm:space-y-3 lg:space-y-4"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-2 sm:space-y-3 lg:space-y-4"
          >
            {questionsData[selectedCategory].map((item, index) => (
              <motion.div
                key={index}
                variants={questionVariants}
                layout
                className="group"
              >
                <div className="border border-[#F1F1F4] rounded-[8px] sm:rounded-[10px] bg-white overflow-hidden shadow-sm sm:shadow-md hover:shadow-lg transition-all duration-300 group-hover:scale-[1.005] sm:group-hover:scale-[1.01]">
                  <motion.div
                    onClick={() => handleQuestionClick(index)}
                    className={`flex items-center justify-between cursor-pointer px-3 sm:px-4 lg:px-6 py-3 sm:py-4 min-h-[52px] sm:min-h-[56px] lg:min-h-[61px] font-lato text-[14px] sm:text-[16px] lg:text-[18px] font-medium transition-colors duration-200 ${
                      selectedQuestion === index ? "text-[#5236FF]" : "text-[#1E1E1E]"
                    }`}
                    whileHover={{ backgroundColor: "rgba(82, 54, 255, 0.02)" }}
                  >
                    <span className="pr-2 sm:pr-3 lg:pr-4 text-left leading-tight flex-1">{item.question}</span>
                    <motion.div 
                      className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0"
                      animate={{ rotate: selectedQuestion === index ? 90 : 0 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    >
                      {selectedQuestion === index ? (
                        <Image
                          src={FAQMinusIcon}
                          alt="Minus Icon"
                          width={16}
                          height={16}
                          className="transition-all duration-200 w-full h-full"
                        />
                      ) : (
                        <Image
                          src={FAQPlusIcon}
                          alt="Plus Icon"
                          width={16}
                          height={16}
                          className="transition-all duration-200 w-full h-full"
                        />
                      )}
                    </motion.div>
                  </motion.div>
                  
                  <AnimatePresence>
                    {selectedQuestion === index && (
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
                          className="px-3 sm:px-4 lg:px-6 pb-3 sm:pb-4 text-[#1E1E1E] border-t border-[#F1F1F4] font-lato text-[13px] sm:text-[14px] lg:text-[16px] font-normal leading-relaxed"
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
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default Accordion;
