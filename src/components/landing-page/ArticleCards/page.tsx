"use client";
import { Card } from "@/components/card/Card";
import Footer from "@/components/landing-page/footer";
import Navbar from "@/components/landing-page/navbar";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "../../../../src/app/blog/ArticleCard.module.css";
import {
  CalenderIcon,
  NewWhiteCalender,
  WhiteArrowIcon,
} from "../../../../svg";
import ArticleApi from "../../../app/api/articleapi";
import blogs_bg from "../../../public/blogs-image/blogs_bg.jpg";
import breakImage from "../../../public/blogs-image/image.png";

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
  data: DataProps[];
}

function ArticleCards() {
  const articleapi = new ArticleApi();
  const [mydata, setMyData] = useState<DataPropsArray | null>();

  const [newData, setNewData] = useState<DataProps | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);

  const getAllArticle = async () => {
    try {
      const data = await articleapi.getAllArticle();
      if (data?.data) {
        setMyData(data);
        setNewData(data.data[0]);
      } else {
        setIsError(true);
      }
    } catch (error) {
      console.error("Error fetching articles:", error);
      setIsError(true);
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

  if (isError || !newData) {
    return <div className="text-center mt-[200px]">Blog not found</div>;
  }

  const stripHtmlTags = (html: string) => {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return doc.body.textContent || "";
  };

  return (
    <div className="au-base bg-white text-black relative img-Wrapper">
      <div className="backgound-img-features relative h-[200px]">
        <Navbar />
      </div>

      <div className="flex justify-center">
        <div
          className="relative h-[616px] w-[1333px] bg-cover bg-center rounded-3xl"
          style={{
            backgroundImage: newData?.img
              ? `url(${process.env.NEXT_PUBLIC_SERVER_URL}/${newData.img})`
              : `url(${blogs_bg.src})`,
          }}
        >
          <div className="absolute bottom-0 left-0 p-6 backdrop-blur-xl rounded-[25px] w-full">
            <div className="flex justify-between pl-11">
              <p className="text-white text-3xl font-bold">
                {newData?.meta_title || "No Title"}
              </p>
              <Link href={`/blog/${newData?.url_name}`}>
                <p className="cursor-pointer">
                  <WhiteArrowIcon />
                </p>
              </Link>
            </div>

            <p className="font-normal text-[18px] text-white pl-11">
              {newData?.meta_descrption
                ? stripHtmlTags(newData?.meta_descrption).length > 1001
                  ? stripHtmlTags(newData?.meta_descrption).substring(0, 100) +
                    "..."
                  : stripHtmlTags(newData?.meta_descrption)
                : "No Description"}
            </p>

            <div className="flex gap-4 pl-11">
              <p>
                <NewWhiteCalender />
              </p>
              <p className="text-[16px] font-normal text-white">
                {newData?.createdAt
                  ? new Date(newData.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "2-digit",
                      year: "numeric",
                    })
                  : "No Date"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] mt-[60px]">
          {mydata?.data?.map((item, index) => (
            <Card
              className={`${styles.blogCard} border border-[#E4E8EE]`}
              key={index}
            >
              <div key={index} className="w-full md:w-[48%] lg:w-[100%]">
                <div className="rounded-xl h-auto">
                  <div
                    className={`mb-[32px] md:!mt-[-30px] md:!mx-[-30px] ${styles.blogImage}`}
                  >
                    <Image
                      src={
                        item?.img
                          ? `${process.env.NEXT_PUBLIC_SERVER_URL}/${item.img}`
                          : breakImage
                      }
                      alt="Blog Image"
                      width={100}
                      height={100}
                      className="w-full h-[253px] !rounded-2xl px-2"
                    />
                  </div>

                  <Link href={`/blog/${item?.url_name}`}>
                    <p className="text-[24px] font-bold mt-2 mb-0 text-[#151418]">
                      {item?.meta_title || "No Title"}
                    </p>
                  </Link>

                  <p className="text-[16px] font-normal text-[#4D4D4D]">
                    {item?.meta_descrption || "No Description"}
                  </p>

                  <div className="flex gap-2">
                    <span>
                      <CalenderIcon />
                    </span>
                    <p>
                      {item?.createdAt
                        ? new Date(item.createdAt).toLocaleDateString("en-US", {
                            month: "long",
                            day: "2-digit",
                            year: "numeric",
                          })
                        : "No Date"}
                    </p>
                  </div>

                  <Link href={`/blog/${item?.url_name}`}>
                    <span className="text-[#5236FF] font-semibold cursor-pointer">
                      Read More
                    </span>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <Footer />
      </div>
    </div>
  );
}

export default ArticleCards;
