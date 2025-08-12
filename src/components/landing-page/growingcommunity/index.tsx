"use client";
import React, { useEffect, useRef, useState } from "react";

interface StatItem {
  value: string;
  label: string;
  numericValue: number;
  suffix: string;
}

export default function GrowingCommunity() {
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats: StatItem[] = [
    { value: "987K+", label: "Total Bookings", numericValue: 987, suffix: "K+" },
    { value: "23K+", label: "Total Users", numericValue: 23, suffix: "K+" },
    { value: "5K+", label: "Registered Cars", numericValue: 5, suffix: "K+" },
    { value: "10K+", label: "Daily Reservations", numericValue: 10, suffix: "K+" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isAnimating) {
            startCounterAnimation();
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [isAnimating]);

  const startCounterAnimation = () => {
    setIsAnimating(true);
    setCounts([0, 0, 0, 0]);

    const duration = 2500; // 2.5 seconds
    const steps = 80;
    const stepDuration = duration / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      
      const progress = currentStep / steps;
      // Smooth easing function for professional feel
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);

      const newCounts = stats.map((stat) => {
        const targetValue = stat.numericValue;
        const currentValue = Math.floor(targetValue * easeOutCubic);
        return currentValue;
      });

      setCounts(newCounts);

      if (currentStep >= steps) {
        clearInterval(timer);
        // Ensure final values are exact
        setCounts(stats.map(stat => stat.numericValue));
        // Reset animation state after a delay to allow re-triggering
        setTimeout(() => {
          setIsAnimating(false);
        }, 2000); // 2 seconds delay after animation completes
      }
    }, stepDuration);
  };

  return (
    <div
      ref={sectionRef}
      className="mt-8 w-full max-w-7xl mx-auto rounded-[24px] bg-[#DBE1FF] px-4 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16 text-center font-lato"
    >
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <h1 className="text-xl sm:text-4xl lg:text-[32px] font-bold text-[#5236FF] leading-snug">
          AutyCloud User Engagement Overview
        </h1>
        <p className="text-base sm:text-lg lg:text-[16px] text-[#4D4D4D] mt-4 leading-relaxed">
          Thousands rely on Auty Cloud to power their rental operations — see how far we&apos;ve come.
        </p>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 sm:gap-y-10 px-2">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="relative">
              <p className="text-[32px] sm:text-[36px] lg:text-[30px] font-bold text-[#151418] transition-all duration-500 ease-out">
                {counts[index]}{stat.suffix}
              </p>
              {/* Professional highlight effect during animation */}
              {isAnimating && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#5236FF]/10 to-transparent opacity-100 animate-pulse" />
              )}
            </div>
            <p className="text-sm sm:text-base lg:text-[14px] text-[#4D4D4D] mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
