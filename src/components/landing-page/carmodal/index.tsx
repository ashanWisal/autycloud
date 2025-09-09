"use client";
import React, { useState, useEffect } from "react";
import { X, BarChart3, Calendar, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CarImage from "@/public/carimg.svg";

const CarRentalModal = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const modalShownInSession = sessionStorage.getItem("carRentalModalShown");

    if (!modalShownInSession) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 60000);

      return () => clearTimeout(timer);
    }
  }, []);

  const closeModal = () => {
    setIsVisible(false);
    sessionStorage.setItem("carRentalModalShown", "true");
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm ">
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full mx-4 overflow-hidden animate-in fade-in zoom-in duration-300">
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-colors duration-200"
        >
          <X size={16} className="text-gray-600" />
        </button>

        <div>
          <div className="mb-6 relative bg-[#EBEFFF]">
            <div className=" rounded-xl py-4 relative overflow-hidden">
              <Image
                src={CarImage}
                alt="Car rental vehicles"
                width={100}
                height={100}
                className="object-contain rounded-lg w-full h-[200px]"
              />
            </div>
          </div>

          <div className="p-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">
                Grow Your Car Rental Business
                <br />
                <span className="text-blue-600">Free for 30 Days!</span>
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                All-in-one car rental management software. Boost bookings.
                <br />
                Save time.
              </p>
            </div>

            <Link
              href="https://app.autycloud.com/signup"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl text-center"
              onClick={() => {
                sessionStorage.setItem("carRentalModalShown", "true");
                closeModal();
              }}
            >
              Start Free Trial Now →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default CarRentalModal;
