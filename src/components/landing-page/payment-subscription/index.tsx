"use client";
import React, { useEffect, useState } from "react";
import { Check } from "react-bootstrap-icons";
import { PlanEntity } from "../../../../models/plans/plans.entity";
import Link from "next/link";
import axios from "axios";

const   PaymentSubscription = () => {
  const [payment, setPayment] = useState<PlanEntity[]>([]);
  const [showPalns, setShowPalns] = useState<Boolean>(true);
  useEffect(() => {
    const getPayments = async () => {
      const paymentData = await axios.get(
        `${process.env.BACKEND_BASE_URL}/api/plans`
      );
      setPayment(paymentData?.data?.data);
    };
    getPayments();
  }, []);

  return (
    <div className="box-bg-img">
      <div className="container pt-28" id="pricing">
      <div className="text-center w-full space-y-6 mr-5">
        <div className="mt-2 text-7xl font-bold text-[#151418]">
        Simple, transparent pricing
        </div>
        <div className="text-[#151418] my-4 text-[18px] ">
        Lorem ipsum dolor sit amet consectetur adipiscing elit dolor posuere vel venenatis eu sit <br /> massa volutpat.
        </div>
      </div>
      <div className="w-full text-center my-5">
        <div className="inline-block border-1 border-gray-100 rounded-md px-2 py-2">
          <div className="flex space-x-2 ">
            <button
              onClick={() => {
                setShowPalns(true);
              }}
              className={`px-4  rounded-md text-gray-600 text-[15px] py-2 ${
                showPalns && "bg-[#dbdfe9]"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => {
                setShowPalns(false);
              }}
              className={`px-4  rounded-md text-gray-600 text-[15px] py-2 ${
                !showPalns && "bg-[#dbdfe9]"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>
      </div>
      <div className="row g-10  space-y-4 lg:space-y-0 ">
        {payment?.map((p, index) => {
          return (
            <>
              <div className="col-xl-3 " key={index}>
                <div className="d-flex h-100 align-items-center">
                  <div className="w-100 d-flex flex-column flex-center rounded-3 bg-light bg-opacity-75 pt-16 pb-16 px-10">
                    <div className="mb-7 text-center">
                      <h1 className="text-dark mb-3 fw-bolder text-[23px]">
                        {p?.plan_name}
                      </h1>

                      <div className="text-gray-400 text-sm mb-3">
                        {p?.sub_line}
                      </div>

                      <div>
                        <span className="text-sm mx-1 text-[#5236ff]">£</span>
                        <span className="text-4xl text-[#5236ff] font-bold">
                          {p?.price
                            ? showPalns
                              ? p?.price
                              : p?.price * 12
                            : "0"}
                        </span>
                        <span className="text-sm mx-2 text-gray-400">{!showPalns ? '/Year' : '/Mon'}</span>
                      </div>
                    </div>

                    <div className="w-100 mb-10">
                      {p?.features?.map((f, index) => {
                        return (
                          <>
                            <div
                              className="d-flex align-items-center justify-between mb-3"
                              key={index}
                            >
                              <span className="text-gray-800 text-[14px]">
                                {f}
                              </span>
                              <span className="bg-[#9ddbba] rounded-full">
                                <Check className="text-green-600" />
                              </span>
                            </div>
                          </>
                        );
                      })}
                    </div>

                    <button className="m-auto px-3 py-2 rounded-lg text-sm inline-block text-white bg-[#5236ff]">
                      <Link href={"/"}>Select</Link>
                    </button>
                  </div>
                </div>
              </div>
            </>
          );
        })}
      </div>
    </div>
    </div>
  );
};

export default PaymentSubscription;
