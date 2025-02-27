"use client";
import React, { useEffect, useState } from "react";
import { Check } from "react-bootstrap-icons";
import { PlanEntity } from "../../../../models/plans/plans.entity";
import Link from "next/link";
import axios from "axios";
import Car_Down from "../../../public/home-images/CarDown.svg";
import Car_up from "../../../public/home-images/Car_up.svg";
import Image from "next/image";

const PaymentSubscription: React.FC = () => {
  const [payment, setPayment] = useState<PlanEntity[]>([]);
  const [showPlans, setShowPlans] = useState<boolean>(true);

  useEffect(() => {
    const getPayments = async () => {
      try {
        const paymentData = await axios.get(
          `${process.env.BACKEND_BASE_URL}/api/plans`,
        );
        setPayment(paymentData?.data?.data);
      } catch (error) {
        console.error("Error fetching payment data", error);
      }
    };
    getPayments();
  }, []);

  const featuresList = [
    { name: "Dashboard & Stats", key: "dashboard" },
    { name: "Vehicles up to", key: "vehicles" },
    { name: "Add Unlimited Owners", key: "unlimitedOwners" },
    { name: "Add Unlimited Customers", key: "unlimitedCustomers" },
    { name: "Add Unlimited Managers", key: "unlimitedManagers" },
    { name: "Add Unlimited Reservations", key: "unlimitedReservations" },
    { name: "Generate Unlimited Reports", key: "unlimitedReports" },
    { name: "Default Dynamic Contract", key: "dynamicContract" },
    { name: "Default Insurance Contract", key: "insuranceContract" },
    { name: "Fine Managements", key: "fineManagements" },
  ];

  return (
    <div className=" w-full font-SFPRO" id="pricing">
      <div className="flex flex-col box-bg-img items-center">
        <div className="text-center w-full space-y-6 mr-5">
          {/* <div className="animation-container">
            <div className="car-down-trans flex justify-end mr-11">
              <Image src={Car_Down} alt="Car_Down" />
            </div>
          </div> */}

          <div className="mt-32 text-4xl md:text-5xl ml-7 lg:text-7xl font-bold text-[#151418]">
            Simple, transparent pricing
          </div>

          {/* <div className="car-up-trans ml-11 ">
            <Image src={Car_up} alt="Car_up" />
          </div> */}
          <div className="text-[#151418] my-4 text-base md:text-lg ml-5 font-[400] px-4 md:px-8">
            Enjoy straightforward pricing with no hidden fees. At AutyCloud, we
            prioritize transparency, ensuring you get
            <br className="hidden sm:inline" />
            exactly what you pay for—no surprises, just great value for your car
            rental needs.
          </div>
        </div>

        {/* Toggle between Monthly and Yearly */}
        <div className=" flex justify-center my-5 border-1 border-[#5236FF] p-1  rounded-xl table-value ">
          <button
            onClick={() => setShowPlans(true)}
            className={`px-4 rounded-md text-gray-600 text-[15px] py-2 ${
              showPlans && "bg-[#F1EFFF]"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setShowPlans(false)}
            className={`px-4 rounded-md text-gray-600 text-[15px] py-2  ${
              !showPlans && "bg-[#F1EFFF]"
            }`}
          >
            Yearly
          </button>
        </div>
      </div>
      <div className="container mx-auto font-mono ">
        <table className="min-w-full border-collapse ">
          <thead>
            <tr>
              <th className="text-left p-4"></th>
              {payment?.map((plan, planIndex) => (
                <th key={planIndex} className="text-center p-4">
                  <h3 className="font-bold text-[#151418] text-2xl sm:text-xl md:text-2xl">
                    {plan.plan_name}
                  </h3>
                  <p className="text-[#151418] text-base sm:text-sm md:text-base">
                    {plan.sub_line}
                  </p>
                </th>
              ))}
            </tr>
            <tr>
              <th className="text-left p-4"></th>
              {payment?.map((plan, planIndex) => (
                <th key={planIndex} className="text-center p-4">
                  <div className="flex flex-col sm:flex-row items-center">
                    <p className="text-4xl font-bold text-[#5236FF] sm:text-2xl md:text-4xl">
                      £{showPlans ? (plan.price ?? 0) : (plan.price ?? 0) * 12}
                    </p>
                    <p className="text-base mt-3 sm:mt-0 sm:ml-1 text-[#151418]">
                      {!showPlans ? "/Yearly" : "/Monthly"}
                    </p>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="w-full font-SFPRODISPLAYREGULAR">
            <tr className="w-full">
              <td className="text-left font-bold p-4 w-[30%] text-2xl">
                What’s Included
              </td>
              {payment?.map((plan, planIndex) => (
                <td key={planIndex} className="text-center p-4 w-[15%]">
                  <Link href="/">
                    <button className="bg-[#F1EFFF] w-full sm:w-48 py-1 px-3 h-12 font-bold text-[#5236FF] rounded-lg mt-2 text-lg">
                      Select
                    </button>
                  </Link>
                </td>
              ))}
            </tr>
            {featuresList?.map((feature, featureIndex) => (
              <tr
                key={featureIndex}
                className={`border-t ${
                  featureIndex % 2 === 0 ? "bg-[#F8F9FD]" : ""
                }`}
              >
                <td className="p-4 text-gray-800 text-xl w-[30%] border-r">
                  {feature.name}
                </td>
                {payment?.map((plan, planIndex) => (
                  <td
                    key={planIndex}
                    className="text-center text-sm p-4 w-[15%] border-r"
                  >
                    {feature.key === "vehicles" ? (
                      <span className="text-gray-800 text-base">
                        {plan?.vehicles || "-"}
                      </span>
                    ) : (
                      <div className="flex justify-center items-center">
                        {plan?.features?.includes(feature?.name) ? (
                          <Check className="text-[#5236FF]" size={25} />
                        ) : (
                          <span>-</span>
                        )}
                      </div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="w-full border-t">
              <td className="text-left p-4 w-[30%] text-white">------</td>
              {payment?.map((plan, planIndex) => (
                <td key={planIndex} className="text-center p-4 w-[15%]">
                  <Link href="/">
                    <button className="bg-[#F1EFFF] w-full sm:w-48 py-1 px-3 h-12 font-bold text-[#5236FF] rounded-lg mt-2 text-lg">
                      Select
                    </button>
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentSubscription;
