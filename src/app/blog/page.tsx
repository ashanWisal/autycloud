import { Metadata } from "next";
import ArticleCards from "../../components/landing-page/ArticleCards/page";
export const metadata: Metadata = {
  title: "Blogs - AutyCloud",
  description:
    "Explore the latest insights, tips, and trends on AutyCloud. Stay informed and inspired with our expertly crafted blogs!",
  alternates: {
    canonical: "https://www.autycloud.com/blogs",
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
