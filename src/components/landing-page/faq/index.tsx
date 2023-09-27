"use client"
import React from "react";
import Button from "../button";
import Accordion from "react-bootstrap/Accordion";

const Faq = () => {
  return (
    <>
      <div className="pt-28" id='faqs'>
        <div className=" lg:flex grid  lg:spcae-y-0 space-y-4">
          <div className="text-left lg:w-1/2 w-full space-y-6 mr-5">
            <div className="mt-2 text-4xl font-bold text-black">
              <span>Frequently Asked Questions</span>
            </div>
            <div className="text-gray-400 mt-4">
              We have compiled common questions to provide you with more
              information and enhance your overall experience.
            </div>
           
          </div>

          <div className=" faq-section lg:w-1/2 w-full">
            <Accordion defaultActiveKey="0" flush className="space-y-3">
              <Accordion.Item className="border-0" eventKey="0">
                <Accordion.Header className="border-1 faq-accordion-header border-gray-300 rounded-xl text-black font-semibold">
                What are the benefits of autoupscale?
                </Accordion.Header>
                <Accordion.Body className="border-0 shadow-sm rounded-lg rounded-t-none text-gray-500">
                Autoupscale reduce the time it takes to rent a car and the costs of hiring people to input data into paper-based records. Additionally, Our system allow rental car companies to track vehicles more efficiently and reduce fuel expenses by eliminating unnecessary travel back to the office for information or paperwork
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item className="border-0" eventKey="1">
                <Accordion.Header className="border-1 faq-accordion-header border-gray-300 rounded-xl text-black font-semibold">
                How can i get my business insured more easily?
                </Accordion.Header>
                <Accordion.Body className="border-0 shadow-sm rounded-lg rounded-t-none text-gray-500">
                If you have  autoupscale, it is easy for you to show authorities that you are legit. When you have all the relevant records in place, it becomes easy for insurance companies to provide you with the same.
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item className="border-0" eventKey="2">
                <Accordion.Header className="border-1 faq-accordion-header border-gray-300 rounded-xl text-black font-semibold">
                Is it easier to track expenses?
                </Accordion.Header>
                <Accordion.Body className="border-0 shadow-sm rounded-lg rounded-t-none text-gray-500">
                Yes, with autoupscale having all the records in one place makes tracking your expenses and budget much easier. This can help with financial planning and decision-making for the future of your business.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </div>
    </>
  );
};

export default Faq;
