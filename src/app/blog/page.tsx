import { Metadata } from "next";
import ArticleCards from "../../components/landing-page/ArticleCards/page";
export const metadata: Metadata = {
  title: "Your Blog Title Here – Autycloud",
  description:
    "Write a compelling summary of your blog post here. Keep it between 150–160 characters to improve SEO and CTR.",
  keywords: "primary keyword, secondary keyword, Autycloud blog",
  alternates: {
    canonical: "https://www.autycloud.com/blog",
  },
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
};
const page = () => {
  return (
    <div>
      <ArticleCards />
    </div>
  );
};

export default page;
