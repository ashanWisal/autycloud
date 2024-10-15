import Image from "next/image";
import DashboardImage from "../public/home-images/dashboard-image.png";
import Dashboard from "../public/home-images/dashboard.png";
import IntregationImage from "../public/home-images/image(4).png";
import Dashboard2 from "../public/home-images/dashboard-2.png";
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
import vehicles from '../public/home-images/vehicles.png'
import Head from "next/head";


const Home = async () => {
  return (
    <>
    	<Head>
        <title>
        AutoUpscale - Cloud-Based CRM for Car Rental Businesses
        </title>
        <meta
          name="description"
          content="Improve customer experience and boost efficiency with AutoUpscale's intuitive cloud-based CRM system. Automate tasks, track vehicles, generate reports, and more"
          key="desc"
        />			
        <meta name="keywords"  content="car rental CRM, cloud-based CRM, car rental software, fleet management, rental car software, car rental automation"/>
	  	</Head>
      <div className=" au-base bg-white text-black">
        <div className="bg-[#5236FF] pb-72  relative">
          <Navbar />
          <div className="py-5  text-center">
          
            <div id="home" className="max-w-[700px] m-auto mt-4 text-white">
              <h1 className="font-bold text-5xl  text-white mt-20">
                CRM System For Rental Business
              </h1>
              <div className="text-sm text-white mt-2 lg:mx-0 mx-3">
                Enhance your customer experience and boost operational
                efficiency with Auto UpScale
              </div>
              <div className="my-3">
                <Button buttonTitle="Get Started" buttonRoute={"https://app.autoupscale.com/signup"}  />
              </div>
            </div>
            <div className="pb-5">

              <div className="image absolute flex justify-center w-full">
                <Image src={DashboardImage} width={800} alt="DashboardImage" className="shadow-white border-[1px] border-[#b5b6bb42] shadow-xl rounded-xl"/>

              </div>
            </div>
          </div>
        </div>

       <div className="mx-5 lg:mx-0">
       <div className="max-w-[1200px]  mx-auto">
          <div className="lg:pt-48 md:pt-48 pt-32  ">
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
          </div>

          <div className="" id="services">
            <div className="text-center pt-5 ">
              <div className=" bg-[#ebecff] text-[#5236FF] inline-block text-sx rounded-xl px-3 font-semibold">
                Advantages
              </div>
              <div className="mt-2 text-4xl font-bold text-black">
                <span>Why AutoUpScale?</span>
              </div>
              <div className="text-gray-400 mt-2">
                Enhance productivity with seamless integrations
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
            <Advantages
              className="flex-row-reverse"
              advantagesTitle="Enhanced Statistics"
              advantagesExplaination=" Analytics that can assist you in making informed and appropriate decisions across various aspects of your business, including reservations, car management, fine handling, and maintenance orders. These will guide your choices and actions in these specific areas, ultimately improving your decision-making process."
              advantagesImage={Dashboard2}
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
              // advantagesTag="Team Work"
            />
            <Advantages
              advantagesExplaination="Our cutting-edge and flexible pricing system makes it incredibly simple to handle rental rates. For instance, you can easily establish and adjust rates based on timeframes, vehicle types, categories, or any other specific requirements you may have, and much more."
              advantagesTitle=" Seamless Rate Management"
              advantagesImage={Dashboard}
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
              // advantagesTag="Team Work"
            />
            <Advantages
              advantagesExplaination="You can customize the fine management cost, specify recipients (such as law enforcement agencies), upload necessary documents like driving licenses and rental agreements, and keep a comprehensive record of all sent fines. Furthermore, you have the option to generate invoices and include the fine amount in the report."
              advantagesTitle=" Streamlined Fine Management"
 
              // advantagesImage={Dashboard2}
              advantagesImage={vehicles}
 
              className="flex-row-reverse"
              optionsOne="Violation tracking"
              optionsTwo="Seamless integration with invoices"
              optionsThree="Fine management "
              optionsFour="Invoices management"
              // advantagesTag="Team Work"
            />
            <Advantages
              advantagesExplaination="With the ability to appoint multiple managers, you can oversee their responsibilities and make necessary decisions conveniently, even while relaxing on your couch, ensuring efficient management without the need for physical presence"
              advantagesTitle="Grow Your Team"
              advantagesImage={Dashboard}
              optionsOne="Manage users"
              optionsTwo="Manage your team"
              optionsThree="Manage authorization"
              optionsFour="RBAC"

              // advantagesTag="Team Work"
            />
            <Advantages
              advantagesExplaination="APIs enable your products or services to interact with other products or services, leading to significant time and cost savings. By making your APIs accessible to partners or the public, you can achieve several benefits:
        "
              advantagesTitle=" API Integration"
              advantagesImage={Dashboard2}
              className="flex-row-reverse"
              additional1="Generate new revenue streams or enhance existing ones."
              additional2=" Extend the reach of your brand."
              additional3=" Foster innovation and efficiency by collaborating with a global network."
              advantagesPara="If you require integration of your website with other systems, don't hesitate to reach out to us!"
              optionsOne="Public API"
              optionsTwo="Integrated portals"
              optionsThree="New revenue streams"
              optionsFour="Enhance the reach"
              // advantagesTag="Team Work"
            />
            <Advantages
              advantagesExplaination="Easily handle vehicle check-ups, repairs, and maintenance to reduce downtime and make customers happier. Keep your rental fleet in great shape and enhance your business's dependability.
        "
              advantagesTitle=" 
          Maintenance Order
          "
              advantagesImage={Dashboard}
              // advantagesTag="Team Work"
              optionsOne="Maintenance management"
              optionsTwo="Service management"
              optionsThree="Track expenses"
              optionsFour="Maintenance notification"
            />
          </div>
          <div id="intregation" className="text-center pt-28 lg:mx-0 ">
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
            {/* <button className="text-gray-500 p-2 px-4 border border-gray-400 rounded-3xl font-semibold">
              All Intregtions
              <TbMathGreater className="inline-block text-xs mx-3 text-gray-600 mb-1" />
            </button> */}
          </div>

          <div className=" " id="testomonial">
            <div className="text-center pt-28">
              <div className=" bg-[#ebecff] text-[#5236FF] inline-block text-sx rounded-xl px-3 font-semibold">
                TESTIMONIALS
              </div>
              <div className="mt-2 text-4xl font-bold text-black">
                <span>Hear What Others Say</span>
              </div>
              <div className="text-gray-400 mt-2">
                Discover what our valued clients and partners have to say about
                their experiences working with us.
              </div>
            </div>

            <div className="  lg:flex lg:space-x-6  mt-5 grid grid-cols-1" id="testomonial">
              <Testimnoials
                TestimnoialImage={Avtar}
                TestimnoialHeading="Justin Gills"
                TestimnoialSubHeading="@justin "
                TestimonialComment="As a business owner, my top priority is effective reporting and monitoring of statistics. With AutoUpScale, I have the ability to access data for each client and individual vehicle, enabling me to make informed decisions. Additionally, it provides the peace of mind of always knowing the precise location of all our vehicles, allowing for better management and restful nights"
              />
              <Testimnoials
                TestimnoialImage={AvtarTwo}
                TestimnoialHeading="Margaret"
                TestimnoialSubHeading="@Margaret"
                TestimonialComment="Thanks to AutoUpscale, our scalability improved significantly. We've eliminated lost orders, maintained control over transactions, and, most importantly, bid farewell to Excel spreadsheets. Our managers are now content with the system."
              />
              <Testimnoials
                TestimnoialImage={AvtarThree}
                TestimnoialHeading="Leon Edwards"
                TestimnoialSubHeading="@edwards "
                TestimonialComment="
                Auto UpsScale has been a revelation for our sales team. With real-time data and analytics, they can make informed decisions, boosting sales and customer relationships

               "
              />
            </div>
          </div>
          <PaymentSubscription />
          <Faq />
          <div className=" pt-28 ">
            <FreeTrials />
          </div>
        </div>
       </div>
        <Footer />
      <FacebookChat/>
      </div>
    </>
  );
};

export default Home;
