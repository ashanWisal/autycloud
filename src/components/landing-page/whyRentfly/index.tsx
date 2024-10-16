import React from 'react'
import Advantages from '../advantages'
import AdvantagesColum from '../advantagesColum';
import Dashboard from "../../../public/home-images/image-three.svg";
import DashboardColumone from "../../../public/home-images/cardone.svg";
import Dashboardcardtwo from "../../../public/home-images/cardtwo.svg";
import Dashboardthree from "../../../public/home-images/cardthree.svg";
import Dashboardcardfour from "../../../public/home-images/cardfour.svg";
import Dashboardcardfive from "../../../public/home-images/cardfive.svg";


const WhyRentfly = () => {
  return (
    <div className=" lg:mx-0 bg-[#F8F9FD] pb-16">
          <div className="max-w-[1200px]   mx-auto">
            {/* <div className="lg:pt-48 md:pt-48 pt-32  ">
            <div className="text-center pb-5 " id='features'>
              <div>
                <div className=" bg-[#ebecff] text-[#5236FF] inline-block text-sx rounded-xl px-3 font-semibold">
                  Features
                </div>
                <div className="mt-2 text-4xl font-bold text-black">
                  <span>Explore our</span>{" "}
                  <span className="text-[#5236FF]"> Amazing</span>{" "}
                  <span>features</span>
                </div>
                <div className="text-gray-400 mt-2">
                  Discover a world of incredible possibilities with our
                  extraordinary features, designed to enhance your experience
                  and simplify your life
                </div>
              </div>
              <div className="mt-5 lg:flex items-start  grid md:grid-cols-2  space-x-3  md:text-center lg:space-y-0 ">
                <FeatureBox
                  featureBoxTitle="Cloud CRM System"
                  featureBoxIcon={FeatureIcon}
                  fetureBoxExplaination="Cloud CRM system for all types of car rental business"
                />

                <FeatureBox
                  featureBoxIcon={Vos}
                  featureBoxTitle="VOS System"
                  fetureBoxExplaination="Complete Fleet Control with Advanced Telematics System"
                />
                <FeatureBox
                  featureBoxIcon={Task}
                  featureBoxTitle="Task Manager"
                  fetureBoxExplaination="Improved planner for efficient operation of your company"
                />
                <FeatureBox
                  featureBoxIcon={Reporting}
                  featureBoxTitle="Reporting Management"
                  fetureBoxExplaination="Detailed reporting and document management in one place"
                />
              </div>
            </div>
          </div> */}

            <div className=" " id="services">
              <div className="text-center pt-5 ">
                {/* <div className=" bg-[#ebecff] text-[#5236FF] inline-block text-sx rounded-xl px-3 font-semibold">
                Advantages
              </div> */}
                <div className="mt-2 text-4xl font-bold text-black">
                  <span className="text-7xl">Why Select RentFLY</span>
                </div>
                <div className=" mt-2">
                  <p className="text-[18px] text-[#010101]">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry,s
                    standard dummy <br /> text ever since the 1500s, when an
                    unknown printer took a galley of type and scrambled it to
                    make a type specimen book.
                  </p>
                </div>
              </div>
              <Advantages
                advantagesTitle="You are in a Control "
                advantagesExplaination=" It encompasses past, current, and future reservations, making the process of adding a reservation, generating a quote, or indicating car unavailability incredibly convenient with just a simple click."
                advantagesImage={Dashboard}
                optionsOne="
              Organise your data
              "
                optionsTwo="
               Always in sync
               "
                optionsThree="               
               Work with any team
               "
                optionsFour="
               Embedded analytics      
               "
              />
              <div className="flex space-x-6">
                <div className="w-[50%]">
                  <AdvantagesColum
                    className="flex-col-reverse"
                    advantagesTitle="Enhanced Statistics "
                    advantagesExplaination=" Analytics that can assist you in making informed and appropriate decisions across various aspects of your business, including reservations, car management, fine handling, and maintenance orders. These will guide your choices and actions in these specific areas, ultimately improving your decision-making process."
                    advantagesImage={DashboardColumone}
                    optionsOne="
               Organise your data
               "
                    optionsTwo="
                Enhance custom report
                "
                    optionsThree="               
                Store your data in Cloud
                "
                    optionsFour="
                Custom dashboard    
                "
                  />
                </div>
                <div className="w-[50%]">
                  <AdvantagesColum
                    advantagesTitle="Seamless Rate Management "
                    advantagesExplaination=" Our cutting-edge and flexible pricing system makes it incredibly simple to handle rental rates. For instance, you can easily establish and adjust rates based on timeframes, vehicle types, categories, or any other specific requirements you may have, and much more."
                    advantagesImage={Dashboardcardtwo}
                    optionsOne="
               Set your own price
               "
                    optionsTwo="
                Custom
                "
                    optionsThree="               
                Hourly
                "
                    optionsFour="
                Monthly    
                "
                  />
                </div>
              </div>
              <Advantages
                className="flex-row-reverse"
                advantagesTitle="Streamlined Fine Management"
                advantagesExplaination=" You can customize the fine management cost, specify recipients (such as law enforcement agencies), upload necessary documents like driving licenses and rental agreements, and keep a comprehensive record of all sent fines. Furthermore, you have the option to generate invoices and include the fine amount in the report."
                advantagesImage={Dashboardthree}
                optionsOne="
                Violation tracking
                "
                optionsTwo="
                Fine management
                "
                optionsThree="               
                Seamless integration 
                "
                optionsFour="
                Invoices management
               "
                // advantagesTag="Team Work"
              />
              <div className="flex space-x-6">
                <div className="w-[50%]">
                  <AdvantagesColum
                    advantagesTitle="Seamless Rate Management "
                    advantagesExplaination=" Our cutting-edge and flexible pricing system makes it incredibly simple to handle rental rates. For instance, you can easily establish and adjust rates based on timeframes, vehicle types, categories, or any other specific requirements you may have, and much more."
                    advantagesImage={Dashboardcardfour}
                    optionsOne="
               Set your own price
               "
                    optionsTwo="
                Custom
                "
                    optionsThree="               
                Hourly
                "
                    optionsFour="
                Monthly    
                "
                  />
                </div>
                <div className="w-[50%]">
                  <AdvantagesColum
                    className="flex-col-reverse"
                    advantagesTitle="Maintenance Order "
                    advantagesExplaination=" Easily handle vehicle check-ups, repairs, and maintenance to reduce downtime and make customers happier. Keep your rental fleet in great shape and enhance your business's dependability."
                    advantagesImage={Dashboardcardfive}
                    optionsOne="
               Maintenance management
               "
                    optionsTwo="
                 Service management
                "
                    optionsThree="               
                Track expenses
                "
                    optionsFour="
                Maintenance notification
                "
                  />
                </div>
              </div>
              <Advantages
                advantagesExplaination="APIs enable your products or services to interact with other products or services, leading to significant time and cost savings. By making your APIs accessible to partners or the public, you can achieve several benefits:"
                advantagesTitle="API Integration"
                advantagesImage={Dashboardthree}
                optionsOne="
              Public API
              "
                optionsTwo="
               Integrated portals               
               "
                optionsThree="               
               New revenue streams
               "
                optionsFour="
               Enhance the reach               
               "
                // advantagesTag="Team Work"
              />
            </div>
            {/* <div id="intregation" className="text-center pt-28 lg:mx-0 ">
              <div className=" bg-[#ebecff] text-[#5236FF] inline-block text-sx rounded-xl px-3 font-bold">
                INTEGRATIONS
              </div>
              <div className="mt-2 lg:text-4xl text-2xl font-bold text-black">
                <span>Seamless Harmony: Integrating with Top Tools</span>
              </div>
              <div className="text-gray-400 mt-2">
                Enhance productivity with seamless integrations
              </div>
              <Image src={IntregationImage} alt="" className="w-full" />
              <button className="text-gray-500 p-2 px-4 border border-gray-400 rounded-3xl font-semibold">
              All Intregtions
              <TbMathGreater className="inline-block text-xs mx-3 text-gray-600 mb-1" />
            </button>
            </div> */}
          </div>
        </div>
  )
}

export default WhyRentfly
