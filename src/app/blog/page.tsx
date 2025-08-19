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
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

  // 👇 Facebook / Open Graph
  openGraph: {
    type: "website",
    url: "https://www.autycloud.com/blog",
    title: "Blog | AutyCloud",
    description:
      "AutyCloud Blog shares tips, insights, and strategies to grow your car rental business, streamline operations, and boost bookings with smart software.",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/8cf7ad56-994b-487d-9ad3-4346a0b9a382.png?token=tsZR5i5ib3T17HoWsWr5ByTgymg755-Dqagnq_tjEGA&height=1200&width=1200&expires=33291587228",
        width: 1200,
        height: 1200,
        alt: "AutyCloud Blog - Car Rental Business Insights",
      },
    ],
  },

  // 👇 Twitter
  twitter: {
    card: "summary_large_image",
    title: "Blog | AutyCloud",
    description:
      "AutyCloud Blog shares tips, insights, and strategies to grow your car rental business, streamline operations, and boost bookings with smart software.",
    images: [
      "https://opengraph.b-cdn.net/production/images/8cf7ad56-994b-487d-9ad3-4346a0b9a382.png?token=tsZR5i5ib3T17HoWsWr5ByTgymg755-Dqagnq_tjEGA&height=1200&width=1200&expires=33291587228",
    ],
  },
};
const page = () => {
  return (
    <div>
      <ArticleCards />
    </div>
  );
};

export default page;
