"use client";
import React, { useState } from "react";
import Image from "next/image";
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

  return (
    <div className="relative max-w-[1328px] z-[9999] container flex flex-col sm:flex-row rounded-lg p-4 space-y-4 sm:space-y-0 sm:space-x-4">
      <div className="sm:basis-[40%] space-y-3 sm:space-y-4">
        {categories.map((category, index) => (
          <div
            key={index}
            onClick={() => handleCategoryClick(index)}
            className={`flex items-center justify-between cursor-pointer transition border border-[#F1F1F4] rounded-[10px] px-6 py-3 ${
              selectedCategory === index
                ? "bg-white text-[#5236FF] font-semibold"
                : "bg-white text-[#1E1E1E] font-medium"
            }`}
          >
            <span className="font-lato text-[16px]">{category}</span>
            <div className={`w-4 h-4 transition-transform`}>
              <Image
                src={ArrowIcon}
                alt="Arrow Icon"
                width={7}
                height={7}
                className={`transition-transform ${
                  selectedCategory === index ? "rotate-90" : ""
                }`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="sm:basis-[60%] space-y-3 sm:space-y-4">
        {questionsData[selectedCategory].map((item, index) => (
          <div
            key={index}
            className="border border-[#F1F1F4] rounded-[10px] bg-white overflow-hidden"
          >
            <div
              onClick={() => handleQuestionClick(index)}
              className={`flex items-center justify-between cursor-pointer px-6 py-3 h-[61px] font-lato text-[18px] font-medium ${
                selectedQuestion === index ? "text-[#5236FF]" : "text-[#1E1E1E]"
              }`}
            >
              {item.question}
              <div className="w-4 h-4">
                {selectedQuestion === index ? (
                  <Image
                    src={FAQMinusIcon}
                    alt="Minus Icon"
                    width={20}
                    height={20}
                  />
                ) : (
                  <Image
                    src={FAQPlusIcon}
                    alt="Plus Icon"
                    width={20}
                    height={20}
                  />
                )}
              </div>
            </div>
            {selectedQuestion === index && (
              <div className="px-6 py-3 text-[#1E1E1E] border-t border-[#F1F1F4] font-lato text-[16px] font-normal">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Accordion;
