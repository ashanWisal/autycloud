import Footer from "@/components/landing-page/footer";
import Navbar from "@/components/landing-page/navbar";
import ArticlesDetails from "../../../components/landing-page/ArticlesDetails/Page";

const page = () => {
  return (
    <div>
      <div className="backgound-img">
        <Navbar />
      </div>
      <div className="pt-24 backgound-img ">
        <ArticlesDetails />
      </div>
      <Footer />
    </div>
  );
};

export default page;
