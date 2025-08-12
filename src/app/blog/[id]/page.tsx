import Footer from "@/components/landing-page/footer";
import Navbar from "@/components/landing-page/navbar";
import { Metadata } from "next";
import { headers } from "next/headers"; // Import the headers module
import ArticleApi from "../../../app/api/articleapi";
import ArticlesDetails from "../ArticlesDetails/Page";
type Props = {
  params: { id: string };
};

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { id } = params;
  const articleApi = new ArticleApi();
  const data = await articleApi.getSingleArticle(id);

  if (!data?.data) {
    return {
      title: "Article Not Found - AutyCloud",
      description: "Sorry, the article you are looking for is not available.",
    };
  }

  const article = data.data;

  const currentUrl = headers().get("x-forwarded-host") || "localhost";
  const canonicalUrl = `https://${currentUrl}/blog/${article.url_name}`;

  return {
    title: `${article.meta_title} - AutyCloud`,
    description:
      article.meta_descrption || "Explore this article on AutyCloud.",
    keywords: "primary keyword, secondary keyword, Autycloud blog",
    alternates: {
      canonical: canonicalUrl,
    },
    robots:
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  };
};

const Page = ({ params }: Props) => {
  return (
    <div>
      <div className="backgound-img relative md:h-[200px]">
        <Navbar />
      </div>
      <div>
        <ArticlesDetails articleId={params.id} />
      </div>
      <Footer />
    </div>
  );
};

export default Page;
