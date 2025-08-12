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
      className="relative max-w-[1328px] z-[9999] container flex flex-col sm:flex-row rounded-lg p-4 space-y-4 sm:space-y-0 sm:space-x-4"
    >
      {/* Categories Section */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="sm:basis-[40%] space-y-3 sm:space-y-4"
      >
        {categories.map((category, index) => (
          <motion.div
            key={index}
            variants={categoryVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleCategoryClick(index)}
            className={`flex items-center justify-between cursor-pointer transition-all duration-300 border border-[#F1F1F4] rounded-[10px] px-6 py-3 ${
              selectedCategory === index
                ? "bg-white text-[#5236FF] font-semibold shadow-lg shadow-[#5236FF]/20"
                : "bg-white text-[#1E1E1E] font-medium hover:shadow-md hover:border-[#5236FF]/30"
            }`}
          >
            <span className="font-lato text-[16px]">{category}</span>
            <motion.div 
              className="w-4 h-4"
              animate={{ rotate: selectedCategory === index ? 90 : 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
              <Image
                src={ArrowIcon}
                alt="Arrow Icon"
                width={7}
                height={7}
                className="transition-colors duration-200"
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
        className="sm:basis-[60%] space-y-3 sm:space-y-4"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-3 sm:space-y-4"
          >
            {questionsData[selectedCategory].map((item, index) => (
              <motion.div
                key={index}
                variants={questionVariants}
                layout
                className="group"
              >
                <div className="border border-[#F1F1F4] rounded-[10px] bg-white overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group-hover:scale-[1.01]">
                  <motion.div
                    onClick={() => handleQuestionClick(index)}
                    className={`flex items-center justify-between cursor-pointer px-6 py-3 h-[61px] font-lato text-[18px] font-medium transition-colors duration-200 ${
                      selectedQuestion === index ? "text-[#5236FF]" : "text-[#1E1E1E]"
                    }`}
                    whileHover={{ backgroundColor: "rgba(82, 54, 255, 0.02)" }}
                  >
                    <span className="pr-4">{item.question}</span>
                    <motion.div 
                      className="w-4 h-4"
                      animate={{ rotate: selectedQuestion === index ? 90 : 0 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    >
                      {selectedQuestion === index ? (
                        <Image
                          src={FAQMinusIcon}
                          alt="Minus Icon"
                          width={20}
                          height={20}
                          className="transition-all duration-200"
                        />
                      ) : (
                        <Image
                          src={FAQPlusIcon}
                          alt="Plus Icon"
                          width={20}
                          height={20}
                          className="transition-all duration-200"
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
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default Accordion;
