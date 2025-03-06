import Image from "next/image";
import React from "react";
import ReservationBoard from "../../../public/home-images/ReservationsDashboard.png";

export default function ManageReservations() {
  return (
    <div className="container mx-auto flex justify-center items-center py-6 sm:py-8 lg:py-12">
      <div className="h-[600px] sm:h-[750px] lg:h-[850px] overflow-hidden rounded-[24px] bg-gradient-to-b from-[#5236FF] to-[#312099] flex flex-col justify-start items-center p-6 sm:p-8 lg:p-12">
        <h1 className="text-[28px] sm:text-[32px] md:text-[36px] font-semibold leading-[39px] text-center mb-4 mt-8 text-white">
          Manage Reservations
        </h1>
        <p className="text-[14px] sm:text-[16px] lg:text-[18px] leading-[24px] text-center mb-6 text-white">
          It encompasses past, current, and future reservations, making the
          process of adding a reservation, generating a quote, or indicating car
          unavailability incredibly convenient with just a simple click.
        </p>
        <div className="text-[14px] sm:text-[16px] text-white flex flex-wrap justify-center gap-4">
          <div className="flex gap-4">
            <button className="bg-[#FFFFFF33] rounded-[24px] px-3 py-2">
              Organize Your Data
            </button>
            <button className="bg-[#FFFFFF33] rounded-[24px] px-2.5 py-2">
              Always in Sync
            </button>
          </div>
          <div className="flex gap-4">
            <button className="bg-[#FFFFFF33] rounded-[24px] px-2 py-2">
              Work with any Team
            </button>
            <button className="bg-[#FFFFFF33] rounded-[24px] px-2 py-2">
              Embedded Analytics
            </button>
          </div>
        </div>
        <Image
          src={ReservationBoard}
          alt="Illustration"
          className="object-cover w-auto h-[450px] sm:h-[550px] lg:h-[650px] mt-8 sm:mt-10 lg:mt-20"
        />
      </div>
    </div>
  );
}
