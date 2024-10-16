import Image from "next/image";
import DashboardImage from "../public/home-images/dashboard-img-1.svg";
import Dashboard from "../public/home-images/image-three.svg";
import IntregationImage from "../public/home-images/image(4).png";
import Dashboard2 from "../public/home-images/dashboard-2.png";
import DashboardColumone from "../public/home-images/cardone.svg";
import Dashboardcardtwo from "../public/home-images/cardtwo.svg";
import Dashboardthree from "../public/home-images/cardthree.svg";
import Dashboardcardfour from "../public/home-images/cardfour.svg";
import Dashboardcardfive from "../public/home-images/cardfive.svg";
import Button from "@/components/landing-page/button";
import Vos from "@/public/home-images/vos.png";
import Reporting from "../public/home-images/reporting.png";
import Task from "../public/home-images/task.png";
import FeatureIcon from "../public/home-images/feature-icon-1.png";
import FeatureBox from "@/components/landing-page/feature-box";
import Navbar from "@/components/landing-page/navbar";
import Advantages from "@/components/landing-page/advantages";
import Blog from "@/components/landing-page/blog";
import BlogImageOne from "../public/home-images/blog-1.png";
import BlogImageTwo from "../public/home-images/blog-2.png";
import BlogImageThree from "../public/home-images/blog-3.png";
import { TbMathGreater } from "react-icons/tb";
import Avtar from "../public/home-images/avtar.png";
import AvtarTwo from "../public/home-images/avtar-2.png";
import AvtarThree from "../public/home-images/avtar-3.png";
import Testimnoials from "@/components/landing-page/testimonial";
import FreeTrials from "@/components/landing-page/free-trials";
import Footer from "@/components/landing-page/footer";
import Faq from "@/components/landing-page/faq";
import PaymentSubscription from "@/components/landing-page/payment-subscription";
import FacebookChat from "./facebook-chat";
import vehicles from "../public/home-images/vehicles.png";
import Head from "next/head";
import { RocketIcon } from "@/../../svg";
import DashboardImageOne from "../public/home-images/image-one.svg";
import DashboardImagetwo from "../public/home-images/image-two.svg";
import AdvantagesColum from "@/components/landing-page/advantagesColum";

const Home = async () => {
  return (
    <>
      <Head>
        <title>AutoUpscale - Cloud-Based CRM for Car Rental Businesses</title>
        <meta
          name="description"
          content="Improve customer experience and boost efficiency with AutoUpscale's intuitive cloud-based CRM system. Automate tasks, track vehicles, generate reports, and more"
          key="desc"
        />
        <meta
          name="keywords"
          content="car rental CRM, cloud-based CRM, car rental software, fleet management, rental car software, car rental automation"
        />
      </Head>
      <div className=" au-base bg-white text-black">
        <div className="backgound-img !pb-[265px]  relative">
          <Navbar />
          <div className="py-5  text-center">
            <div className="max-w-[700px] m-auto mt-4 text-[#010101]">
              <div className="my-3">
                <Button
                  className="bg-[rgba(255,255,255,0.15)] rounded-xl backdrop-blur-3xl"
                  buttonTitle="The Best CRM System is Out Now! "
                  buttonRoute={"https://app.autoupscale.com/signup"}
                />
              </div>
              <h1 className="font-bold text-5xl  text-[#010101]">
                Drive Your Business <br /> Forward with Seamless Car Rental
                Management!
              </h1>
              <div className="text-sm text-[#010101] mt-2 lg:mx-0 mx-3">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry,s standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book.
              </div>
              <div className="mt-8 mb-16">
                <Button
                  className="bg-[#5236FF] rounded-lg text-white"
                  buttonTitle="Start Free Trial"
                  buttonRoute={"https://app.autoupscale.com/signup"}
                />
                <Button
                  className="bg-[#15192C] rounded-lg text-white ml-4"
                  buttonTitle="Get Demo"
                  buttonRoute={"https://app.autoupscale.com/signup"}
                />
              </div>
            </div>
            <div className="pb-24">
              <div className="image absolute flex justify-center w-full">
                <Image
                  src={DashboardImage}
                  width={800}
                  alt="DashboardImage"
                  className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>

        <div className=" bg-[#F8F9FD] py-32">
          <h1 className="text-center text-[#010101] text-7xl font-bold">
            The Reason why RentFLY is Best <br /> for Rent Business
          </h1>
          <div className="container mt-16">
            <div className="flex justify-between my-4">
              <div className="w-[58%]">
                <Image
                  src={DashboardImageOne}
                  width={800}
                  alt="DashboardImage"
                  className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl h-[500px]"
                />
              </div>
              <div className="w-[38%]">
                <Image
                  src={DashboardImagetwo}
                  width={800}
                  alt="DashboardImage"
                  className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl h-[500px]"
                />
              </div>
            </div>
            <div className="flex justify-between my-4">
              <div className="w-[38%]">
                <Image
                  src={DashboardImagetwo}
                  width={800}
                  alt="DashboardImage"
                  className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl h-[500px]"
                />
              </div>
              <div className="w-[58%]">
                <Image
                  src={DashboardImageOne}
                  width={800}
                  alt="DashboardImage"
                  className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl h-[500px]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className=" mx-5 lg:mx-0 bg-white py-32">
          <div className="container bg-[#F1EFFF] rounded-[32px] flex">
            <div className="w-[60%] p-10">
              <h1 className="font-medium text-5xl  text-[#010101]">
                Boost Your Business by 80% with RentFLY – Affordable, Efficient
                Car Rental Solutions!
              </h1>
              <div className="text-sm text-[#010101] mt-6 ">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry,s standard dummy
                text ever since the 1500s,
              </div>
              <div className="mt-8">
                <Button
                  className="bg-[#5236FF] rounded-lg text-white"
                  buttonTitle="Start Free Trial"
                  buttonRoute={"https://app.autoupscale.com/signup"}
                />
                <Button
                  className="bg-[#15192C] rounded-lg text-white ml-4"
                  buttonTitle="Get Demo"
                  buttonRoute={"https://app.autoupscale.com/signup"}
                />
              </div>
            </div>
            <div className="w-[40%] flex justify-end items-end">
              <Image
                src={DashboardImage}
                width={800}
                alt="DashboardImage"
                className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl"
              />
            </div>
          </div>
        </div>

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
        <div className="box-bg-img">
        <div className="container ">
          <PaymentSubscription />
        </div>
        </div>
        <div className=" pb-10 bg-[#F8F9FD] " id="testomonial">
              <div className="text-center pt-16">
                <div className="mt-2 text-7xl font-bold text-black">
                  <span>Unveil the Companies <br /> embark On A Journey Of Growth <br /> With RentFLY.</span>
                </div>
              </div>

              <div
                className="  lg:flex lg:space-x-6  mt-5 grid grid-cols-1 "
                id="testomonial"
              >
                <Testimnoials
                  TestimnoialImage={Avtar}
                  TestimnoialHeading="Justin Gills"
                  TestimnoialSubHeading="@justin "
                  TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
                />
                <Testimnoials
                  TestimnoialImage={AvtarTwo}
                  TestimnoialHeading="Margaret"
                  TestimnoialSubHeading="@Margaret"
                  TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
                />
                <Testimnoials
                  TestimnoialImage={AvtarThree}
                  TestimnoialHeading="Leon Edwards"
                  TestimnoialSubHeading="@edwards "
                  TestimonialComment="
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...

               "
                />
                <Testimnoials
                  TestimnoialImage={AvtarTwo}
                  TestimnoialHeading="Margaret"
                  TestimnoialSubHeading="@Margaret"
                  TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
                />
                <Testimnoials
                  TestimnoialImage={AvtarThree}
                  TestimnoialHeading="Leon Edwards"
                  TestimnoialSubHeading="@edwards "
                  TestimonialComment="
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...

               "
                />
              </div>
              <div
                className="  lg:flex lg:space-x-6 ml-6 mt-5 grid grid-cols-1 "
                id="testomonial"
              >
                <Testimnoials
                  TestimnoialImage={Avtar}
                  TestimnoialHeading="Justin Gills"
                  TestimnoialSubHeading="@justin "
                  TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
                />
                <Testimnoials
                  TestimnoialImage={AvtarTwo}
                  TestimnoialHeading="Margaret"
                  TestimnoialSubHeading="@Margaret"
                  TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
                />
                <Testimnoials
                  TestimnoialImage={AvtarThree}
                  TestimnoialHeading="Leon Edwards"
                  TestimnoialSubHeading="@edwards "
                  TestimonialComment="
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...

               "
                />
                <Testimnoials
                  TestimnoialImage={AvtarTwo}
                  TestimnoialHeading="Margaret"
                  TestimnoialSubHeading="@Margaret"
                  TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
                />
                <Testimnoials
                  TestimnoialImage={AvtarThree}
                  TestimnoialHeading="Leon Edwards"
                  TestimnoialSubHeading="@edwards "
                  TestimonialComment="
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...

               "
                />
              </div>
            </div>
           <div className="container">
           <Faq />
           </div>
        <div className="mt-5 py-5  text-center bg-[#F8F9FD] box-bg-img">
              <div className=" mt-4 text-[#010101]">
                <h1 className="font-bold text-3xl  text-[#010101]">
                Boost Your Business by 80% with RentFLY – Affordable, <br /> Efficient Car Rental Solutions!
                </h1>
                <div className="text-sm text-[#010101] mt-2 lg:mx-0 mx-3">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry,s standard <br /> dummy text ever since the 1500s,
                </div>
                <div className="mt-8 mb-16">
                  <Button
                    className="bg-[#5236FF] rounded-lg text-white"
                    buttonTitle="Start Free Trial"
                    buttonRoute={"https://app.autoupscale.com/signup"}
                  />
                  <Button
                    className="bg-[#15192C] rounded-lg text-white ml-4"
                    buttonTitle="Get Demo"
                    buttonRoute={"https://app.autoupscale.com/signup"}
                  />
                </div>
              </div>
              <div className="">
                <div className="image flex justify-center w-full">
                  <Image
                    src={DashboardImage}
                    width={800}
                    alt="DashboardImage"
                    className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl"
                  />
                </div>
              </div>
            </div>

        <Footer />
        <FacebookChat />
      </div>
    </>
  );
};

export default Home;
