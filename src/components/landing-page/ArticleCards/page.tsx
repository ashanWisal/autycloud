"use client";
import HeroSection from "@/components/landing-page/HeroSection/HeroSection";
import Navbar from "@/components/landing-page/navbar";
import CTA from "@/components/landing-page/CTA";
import Footer from "@/components/landing-page/footer";
import Link from "next/link";
import blogs_bg from "../../../public/blogs-image/blogs_bg.jpg";
import Image from "next/image";
import { CalenderIcon, WhiteArrowIcon } from "../../../../svg";
import ArticleApi from "../../../app/api/articleapi";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import car_img from "../../public/blogs-image/car_img.jpg";
import { data } from "autoprefixer";
import breakImage from "../../../components/images/image.png";
import { Card } from "@/components/card/Card";
import styles from "../../../../src/app/blog/ArticleCard.module.css";

interface DataProps {
  meta_title?: string;
  _id?: number;
  url_name?: string;
  meta_descrption?: string;
  img?: string;
  main_description?: string;
  createdAt?: string;
  Image?: string;
}

interface DataPropsArray {
  data?: DataProps[];
}
function Page() {
  const articleapi = new ArticleApi();

  const [article, setArticle] = useState<DataProps | null>(null);

  const [mydata, setMyData] = useState<DataPropsArray>();
  const [loading, setLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);

  const getAllArticle = async () => {
    try {
      const data = await articleapi.getAllArticle();

      setArticle(data?.data);

      setMyData(data);
    } catch (error) {
      console.log("error is", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getAllArticle();
  }, []);

  if (loading) {
    return <div className="text-center mt-[200px]">Loading...</div>;
  }

  if (isError || !article) {
    return <div className="text-center mt-[200px]">Blog not found</div>;
  }

 

  return (
    <div className=" au-base bg-white text-black relative img-Wrapper">
      <div className="backgound-img-features relative  h-[200px]">
        <Navbar />
      </div>
      <div className="flex justify-center">
        <div
          className="relative flex !justify-center items-center h-[616px] w-[1333px] bg-cover bg-center"
          style={{ backgroundImage: `url(${blogs_bg.src})` }}
        >
          <div className="absolute bottom-0 left-0 p-6 backdrop-blur-xl rounded-[25px] ">
            <div className="flex justify-between">
              <p className="text-white text-3xl font-bold">
                Thinking about buying a Toyota RAV4?
              </p>
              <p className="cursor-pointer">
                <WhiteArrowIcon />
              </p>
            </div>
            <p className="font-normal text-[18px] text-white">
              Nevertheless, the RAV4's powerplant is certainly adequate for the
              task, but no one will accuse the RAV4 of having best-in-class
              power handling, or driver engagement.
            </p>
            <div className="flex gap-4">
              <p>
                <CalenderIcon />
              </p>
              <p className="text-[16px] font-normal text-[white]">
                January 25, 2025
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] mt-[60px]">
          {mydata?.data &&
            mydata?.data?.map((item, index) => (
              <Card
                className={`${styles.blogCard} border border-[#E4E8EE]`}
                key={index}
              >
                <div key={index} className="w-full md:w-[48%] lg:w-[100%]">
                  <div className="rounded-xl h-auto">
                    <div
                      className={`mb-[32px] md:!mt-[-30px] md:!mx-[-30px]  ${styles.blogImage}`}
                    >
                      <Image
                        src={
                          item?.img !== ""
                            ? `${process.env.NEXT_PUBLIC_SERVER_URL}/${item?.img}`
                            : breakImage
                        }
                        alt="car_img"
                        width={100}
                        height={100}
                        className="w-full h-[253px] rounded-t-lg"
                      />
                    </div>

                    <p className="text-[24px] font-bold mt-2 mb-0 text-[#151418] px-3">
                      {item?.meta_title}
                    </p>

                    <div className="flex gap-2">
                      <p className="text-[16px] font-normal text-[#4D4D4D] px-3">
                        {item?.meta_descrption}
                      </p>
                    </div>
                    <div>
                      <div className="flex gap-2 ml-4">
                        <span>
                          <CalenderIcon />
                        </span>
                        <p>
                          {new Date(item?.createdAt || "").toLocaleDateString(
                            "en-US",
                            {
                              month: "long",
                              day: "2-digit",
                              year: "numeric",
                            }
                          )}
                        </p>
                      </div>
                      <Link href={`/blog/${item?.url_name}`}>
                        <span className="text-[#5236FF] font-semibold cursor-pointer pl-4">
                          Read More
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
        </div>
      </div>

      {/* <CTA /> */}
      <div className="mt-10">
        <Footer />
      </div>
    </div>
  );
}

export default Page;
