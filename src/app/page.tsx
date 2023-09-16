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
async function getData() {
  const res = await fetch(`${process.env.BACKEND_BASE_URL}/api/plans`);
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  return res.json();
}
const Home = async () => {
  const paymentData = await getData();
  const payment = paymentData?.data;
  return (
    <>
      <div className="au-base bg-white text-black">
        <div className="bg-[#5236FF] pb-72  relative">
          <Navbar />

          <div className="py-5  text-center">
            <div className="bg-white text-[#5236FF] inline-block text-xs px-2 py-[2px] rounded-xl font-semibold">
              CRM Systen
            </div>
            <div className="max-w-[700px] m-auto mt-4 text-white">
              <h1 className="font-bold text-5xl  text-white">
                CRM System For Rental Business
              </h1>
              <div className="text-sm text-white mt-2 lg:mx-0 mx-3">
                Enhance your customer experience and boost operational
                efficiency with Auto UpScale
              </div>
              <div className="my-3">
                <Button buttonTitle="Get Started" buttonRoute={"/"} />
              </div>
            </div>
            <div className="pb-5">
              <div className="image absolute flex justify-center w-full">
                <Image src={DashboardImage} width={800} alt="DashboardImage" />
              </div>
            </div>
          </div>
        </div>
        <div className="lg:pt-48 md:pt-48 pt-32 lg:mx-28 mx-8">
          <div className="text-center pb-5">
            <div>
              <div className=" bg-[#ebecff] text-[#5236ff] inline-block text-sx rounded-xl px-3 font-semibold">
                Features
              </div>
              <div className="mt-2 text-4xl font-bold text-black">
                <span>Explore our</span>{" "}
                <span className="text-[#5236ff]"> Amazing</span>{" "}
                <span>features</span>
              </div>
              <div className="text-gray-400 mt-2">
                Discover a world of incredible possibilities with our
                extraordinary features, designed to enhance your experience and
                simplify your life
              </div>
            </div>
            <div className="mt-5 lg:flex  grid md:grid-cols-2  space-x-3mx-8 md:text-center lg:space-y-0 ">
              <FeatureBox
                featureBoxTitle="Cloud CRM System"
                featureBoxIcon={FeatureIcon}
                fetureBoxExplaination="Cloud CRM system for all types of car rental business"
              />

              <FeatureBox
                featureBoxIcon={Vos}
                featureBoxTitle="VOS System"
                fetureBoxExplaination="Full vehicle control with Telematics"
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

        <div className="lg:mx-28 mx-8">
          <div className="text-center pt-5 ">
            <div className=" bg-[#ebecff] text-[#5236ff] inline-block text-sx rounded-xl px-3 font-semibold">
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
            advantagesTitle="You are in a control "
            advantagesExplaination=" It encompasses past, current, and future reservations, making the process of adding a reservation, generating a quote, or indicating car unavailability incredibly convenient with just a simple click."
            advantagesImage={Dashboard}
          />
          <Advantages
            className="flex-row-reverse"
            advantagesTitle="Enhanced statistics"
            advantagesExplaination=" Analytics that can assist you in making informed and appropriate decisions across various aspects of your business, including reservations, car management, fine handling, and maintenance orders. These will guide your choices and actions in these specific areas, ultimately improving your decision-making process."
            advantagesImage={Dashboard2}
            // advantagesTag="Team Work"
          />
          <Advantages
            advantagesExplaination="Our cutting-edge and flexible pricing system makes it incredibly simple to handle rental rates. For instance, you can easily establish and adjust rates based on timeframes, vehicle types, categories, or any other specific requirements you may have, and much more."
            advantagesTitle=" Seamless rate management"
            advantagesImage={Dashboard}
            // advantagesTag="Team Work"
          />
          <Advantages
            advantagesExplaination="You can customize the fine management cost, specify recipients (such as law enforcement agencies), upload necessary documents like driving licenses and rental agreements, and keep a comprehensive record of all sent fines. Furthermore, you have the option to generate invoices and include the fine amount in the report."
            advantagesTitle=" Streamlined fine management"
            advantagesImage={Dashboard}
            className="flex-row-reverse"

            // advantagesTag="Team Work"
          />{" "}
          <Advantages
            advantagesExplaination="With the ability to appoint multiple managers, you can oversee their responsibilities and make necessary decisions conveniently, even while relaxing on your couch, ensuring efficient management without the need for physical presence"
            advantagesTitle="Grow your team"
            advantagesImage={Dashboard}
            // advantagesTag="Team Work"
          />{" "}
          <Advantages
            advantagesExplaination="APIs enable your products or services to interact with other products or services, leading to significant time and cost savings. By making your APIs accessible to partners or the public, you can achieve several benefits:
        "
            advantagesTitle=" API integration"
            advantagesImage={Dashboard}
            className="flex-row-reverse"
            additional1="Generate new revenue streams or enhance existing ones."
            additional2=" Extend the reach of your brand."
            additional3=" Foster innovation and efficiency by collaborating with a global network."
            advantagesPara="If you require integration of your website with other systems, don't hesitate to reach out to us!"
            // advantagesTag="Team Work"
          />
          <Advantages
            advantagesExplaination="Easily handle vehicle check-ups, repairs, and maintenance to reduce downtime and make customers happier. Keep your rental fleet in great shape and enhance your business's dependability.
        "
            advantagesTitle=" 
          Maintenance order
          "
            advantagesImage={Dashboard}
            // advantagesTag="Team Work"
          />
        </div>
        <div className="text-center pt-28 lg:mx-0 mx-8">
          <div className=" bg-[#ebecff] text-[#5236ff] inline-block text-sx rounded-xl px-3 font-bold">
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
            All Intregtions{" "}
            <TbMathGreater className="inline-block text-xs mx-3 text-gray-600 mb-1" />
          </button>
        </div>

        <div className="lg:mx-28 mx-8">
          <div className="text-center pt-28">
            <div className=" bg-[#ebecff] text-[#5236ff] inline-block text-sx rounded-xl px-3 font-semibold">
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

          <div className=" lg:flex lg:space-x-6  mt-5 grid grid-cols-1">
            <Testimnoials
              TestimnoialImage={Avtar}
              TestimnoialHeading="Demetria Gills"
              TestimnoialSubHeading="@Demetria "
              TestimonialComment="Playing around with @Optimind I’m back logging key thoughts, and details and soundbites from and episodes, books, meetings, articles, etc from the past week. So far, it’s a knowledge worker’s dream come true."
            />
            <Testimnoials
              TestimnoialImage={AvtarTwo}
              TestimnoialHeading="Fabrizio Reandi"
              TestimnoialSubHeading="@Fabrizio"
              TestimonialComment="Really, really liking @OptiMind so far. It's just the right amount of simple/fast for a personal note taking app and does most of the hard work of organizing in the background."
            />
            <Testimnoials
              TestimnoialImage={AvtarThree}
              TestimnoialHeading="Thomas Rose"
              TestimnoialSubHeading="@Thomas "
              TestimonialComment="All righty. I have to give a massive shout-out to @maccaw for and pioneering @OptiMind. It has already matured to a point where it
            is a daily driver for me.  (especially perfect bits of structured data) is superb."
            />
          </div>
        </div>
        <PaymentSubscription payment={payment} />

        {/* <div className="lg:mx-28 mx-8 pt-28">
          <div className="lg:flex grid justify-between items-end lg:space-y-0 space-y-7">
            <div className="text-left ">
              <div className="mt-2 text-4xl font-bold text-black">
                <span>News from our team</span>
              </div>
              <div className="text-gray-400 mt-2">
                We are currently working on the features below.
              </div>
            </div>
            <div>
              <button className="text-gray-500 p-2 px-4 border border-gray-400 rounded-3xl font-semibold">
                Check Our Blog
                <TbMathGreater className="inline-block text-xs mx-3 text-gray-600 mb-1" />
              </button>
            </div>
          </div>

          <div className=" lg:flex grid grid-cols-1 lg:space-x-6 space-y-6 lg:space-y-0 mt-5">
            <Blog
              blogImage={BlogImageOne}
              blogTitle="Enhanging Your Audio Experience "
              blogDate="Jul 7, 2023"
            />
            <Blog
              blogImage={BlogImageTwo}
              blogTitle="Amplify Your Podcast with Saturation: Streamline & Enhance "
              blogDate="Jul 3, 2023"
            />
            <Blog
              blogImage={BlogImageThree}
              blogTitle="A Beginner's Guide to Starting Your Own Podcast"
              blogDate="Jul 3, 2023"
            />
          </div>
        </div> */}

        <Faq />
        <div className="lg:mx-28 pt-28 mx-8">
          <FreeTrials />
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Home;
