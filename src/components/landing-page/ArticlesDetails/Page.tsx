"use client";

import useCheckMobileScreen from "@/hooks/UseCheckMobileScreen";
import breakImage from "@/public/blogs-image/image.png";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ArticleApi from "../../../../src/app/api/articleapi";

interface ArticleData {
  _id?: string;
  meta_title: string;
  url_name?: string;
  meta_descrption?: string;
  img?: string;
  createdAt?: string;
  main_description?: string;
}

export default function ArticlesDetail() {
  const router = useRouter();
  const { id: ArticlesDetail } = useParams();

  const articleApi = new ArticleApi();
  const isItMobile = useCheckMobileScreen();

  const [article, setArticle] = useState<ArticleData | null>(null);
  const [articles, setArticles] = useState<ArticleData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);
  const [isRecentLoading, setIsRecentLoading] = useState<boolean>(true);
  const [isRecentError, setIsRecentError] = useState<boolean>(false);

  const getArticleDetail = async () => {
    if (typeof ArticlesDetail === "string") {
      try {
        const response = await articleApi.getSingleArticle(ArticlesDetail);
        setArticle(response?.data);
      } catch (error) {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const getAllArticles = async (): Promise<ArticleData[]> => {
    try {
      const response = await articleApi.getAllArticle();

      const articlesData = Array.isArray(response?.data) ? response?.data : [];
      setArticles(articlesData);
      return articlesData;
    } catch (error) {
      setIsRecentError(true);
      return [];
    } finally {
      setIsRecentLoading(false);
    }
  };

  useEffect(() => {
    getArticleDetail();
    getAllArticles();
  }, [ArticlesDetail]);
  const recentPosts = (Array.isArray(articles) ? articles : [])
    .filter((article) => article.createdAt)
    .sort(
      (a, b) =>
        new Date(b?.createdAt || 0).getTime() -
        new Date(a?.createdAt || 0).getTime(),
    )
    .slice(0, 5);

  if (isLoading) {
    return <div className="text-center mt-[200px]">Loading...</div>;
  }

  if (isLoading) {
    return <div className="text-center mt-[200px]">Loading...</div>;
  }

  if (isError || !article) {
    return <div className="text-center mt-[200px]">Blog not found</div>;
  }
  return (
    <div className="container my-28 mb-50 flex flex-row">
      <div className="w-full md:w-[70%] mx-auto px-1.5">
        {article && article?.img && (
          <div className="w-full h-64 md:h-[550px]">
            <Image
              src={
                article?.img !== ""
                  ? `${process.env.NEXT_PUBLIC_SERVER_URL}/${article?.img}`
                  : breakImage
              }
              alt="img"
              height={150}
              width={200}
              className="mb-5 rounded-2xl w-full h-full"
            />
          </div>
        )}
        <p className="font-bold font-titillium text-2xl pt-10">
          {article?.createdAt &&
            new Date(article.createdAt).toLocaleDateString("en-US", {
              month: "long",
              day: "2-digit",
              year: "numeric",
            })}
        </p>
        <h1 className="md:text-5xl text-3xl font-bold capitalize text-[#071B2C] font-titillium text-left mt-6 ">
          {article?.meta_title}
        </h1>
        <div
          dangerouslySetInnerHTML={{
            __html:
              article?.main_description?.replace(
                /<p[^>]*>(\s|&nbsp;|<strong>\s*(&nbsp;)*\s*<\/strong>)*<\/p>/g,
                "",
              ) || "",
          }}
          className="font-titillium text-lg text-gray-500 mt-5 article-content my-blog"
          style={
            {
              "--link-color": "#007bff",
              "--link-hover-color": "#0056b3",
            } as React.CSSProperties
          }
        />
      </div>

      {!isItMobile && (
        <div className="w-full md:w-[30%] ml-8 px-8 border-l-2 border-[#CC99F4]">
          <h1 className="text-[27px] font-bold capitalize text-[#071B2C] font-titillium text-center mt-6">
            Recent Posts
          </h1>
          <div className="w-[70%] mx-auto mt-8">
            {recentPosts?.map((post: any) => (
              <Link
                key={post?._id}
                href={`/blog/${post?.url_name}`}
                onClick={() => console.log("clicking", post?.url_name)}
                className="flex items-center justify-between flex-col mb-[40px]"
              >
                <div className="mb-[15px]">
                  <Image
                    src={
                      post?.img !== ""
                        ? `${process.env.NEXT_PUBLIC_SERVER_URL}/${post?.img}`
                        : breakImage
                    }
                    width={100}
                    height={100}
                    alt={post?.meta_title}
                    className="w-full rounded-lg"
                  />
                </div>
                <h4 className="!text-[16px] font-bold leading-[20px] font-clash text-[#071B2C]">
                  {post?.meta_title}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
