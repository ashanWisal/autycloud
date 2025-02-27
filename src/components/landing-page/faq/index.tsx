"use client";
import React from "react";
import Button from "../button";
import Accordion from "react-bootstrap/Accordion";

const Faq = () => {
  return (
    <>
      <div className="container pt-28 font-SFPRODISPLAYREGULAR" id="faqs">
        <div className="text-center mb-6">
          <h1 className="text-[#151418] text-4xl md:text-7xl font-bold font-SFPRODISPLAYREGULAR">
            Things,{" "}
            <span className="text-white bg-[#5236FF] rounded-full py-1 px-3 text-3xl md:text-5xl">
              ?
            </span>{" "}
            You <br className="hidden md:block" /> Probably Wonder.
          </h1>
          <p className="text-[#010101] text-base md:text-lg font-SFPRODISPLAYREGULAR mt-3">
            Frequently Asked Questions
          </p>
        </div>

        <div className=" lg:flex grid  lg:spcae-y-0 space-y-4 font-SFPRODISPLAYREGULAR">
          <div className="text-left lg:w-1/2 w-full space-y-6 mr-5 pl-11">
            <div className="mt-2 text-2xl sm:text-4xl font-bold text-black text-center">
              <span className="block">
                <span className="ml-7">If you Can’t Find your</span> <br />
                <span className="-ml-48 ">Answer</span>
                <br /> Send your Question
              </span>
              {/* <span className="block"> </span> */}
            </div>

            <div className="text-[#5236FF] mt-2 font-SFPRODISPLAYREGULAR text-center">
              help@AutyCloud.com
            </div>
          </div>

          <div className=" faq-section lg:w-1/2 w-full font-SFPRODISPLAYREGULAR h-72">
            <Accordion defaultActiveKey="0" flush className="space-y-3">
              <Accordion.Item className="border-0" eventKey="0">
                <div className="border solid 2px rounded-xl border-gray-300">
                  <Accordion.Header className=" faq-accordion-header  rounded-xl text-black font-semibold font-SFPRODISPLAYREGULAR">
                    What are the benefits of AutyCloud?
                  </Accordion.Header>
                  <Accordion.Body className="border-0 shadow-sm rounded-lg rounded-t-none text-gray-500 font-SFPRODISPLAYREGULAR">
                    AutyCloud reduce the time it takes to rent a car and the
                    costs of hiring people to input data into paper-based
                    records. Additionally, Our system allow rental car companies
                    to track vehicles more efficiently and reduce fuel expenses
                    by eliminating unnecessary travel back to the office for
                    information or paperwork
                  </Accordion.Body>
                </div>
              </Accordion.Item>
              <Accordion.Item className="border-0" eventKey="1">
                <div className="border solid 2px rounded-xl border-gray-300">
                  <Accordion.Header className=" faq-accordion-header  rounded-xl text-black font-semibold font-SFPRODISPLAYREGULAR">
                    How can i get my business insured more easily?
                  </Accordion.Header>
                  <Accordion.Body className="border-0 shadow-sm rounded-lg rounded-t-none text-gray-500">
                    If you have AutyCloud, it is easy for you to show
                    authorities that you are legit. When you have all the
                    relevant records in place, it becomes easy for insurance
                    companies to provide you with the same.
                  </Accordion.Body>
                </div>
              </Accordion.Item>
              <Accordion.Item className="border-0" eventKey="2">
                <div className="border solid 2px rounded-xl border-gray-300">
                  <Accordion.Header className=" faq-accordion-header border-gray-300 rounded-xl text-black font-semibold">
                    Is it easier to track expenses?
                  </Accordion.Header>
                  <Accordion.Body className="border-0 shadow-sm rounded-lg rounded-t-none text-gray-500">
                    Yes, with AutyCloud having all the records in one place
                    makes tracking your expenses and budget much easier. This
                    can help with financial planning and decision-making for the
                    future of your business.
                  </Accordion.Body>
                </div>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </div>
    </>
  );
};

export default Faq;
