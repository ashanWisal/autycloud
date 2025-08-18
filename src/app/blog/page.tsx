import { Metadata } from "next";
import ArticleCards from "../../components/landing-page/ArticleCards/page";
export const metadata: Metadata = {
  title: "Blog | AutyCloud",
  description:
    "AutyCloud Blog shares tips, insights, and strategies to grow your car rental business, streamline operations, and boost bookings with smart software.",
  keywords: "car rental software, car rental management system, fleet management software, rental booking software, online car rental platform, AutyCloud software, how to manage a car rental business, car rental software for small businesses, fleet tracking software for rentals, best software for car rental management, automate car rental bookings, car rental business growth tips",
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
