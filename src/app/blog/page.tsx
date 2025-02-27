import Navbar from "@/components/landing-page/navbar";
import React from "react";
import Link from "next/link";
import { BsArrowUpRight } from "react-icons/bs";
import Footer from "@/components/landing-page/footer";
import Head from "next/head";

const Blog = () => {
  return (
    <>
      <Head>
        <title>
          AutyCloud Blog | Insights for Optimizing Your Car Rental Business
        </title>
        <meta
          name="description"
          content="Stay ahead of the curve with expert advice and industry trends on the AutyCloud blog. Learn how to improve your car rental business"
          key="desc"
        />
        <meta
          name="keywords"
          content="car rental industry trends, car rental marketing tips, optimizing car rental operations"
        />
      </Head>
      <Navbar bgColor="bg-[#5236ff]" />
      <section id="blog-area">
        <div className="container">
          <div className="row">
            <div className="col-xxl-12">
              <div className="blog-sec-title-wrapper">
                <h2 className="blog-sec-sub-title">Recent Blog</h2>
                <h3 className="blog-sec-title">Recent Car Blog Highlights</h3>
              </div>
            </div>
          </div>
          <div className="row map">
            <>
              <div className="col-xxl-6 col-xl-6 col-lg-6">
                <article className="blog-item my-2">
                  <div className="blog-image-wrapper">
                    <Link href={`/blog-detail-1`}>
                      <div className="blog-image-box">
                        <img
                          src={`https://rentrax.com/wp-content/uploads/2021/11/You-can-manage-a-large-fleet-with-the-benefits-of-online-car-rental-software.jpg`}
                          height={500}
                          alt="blog"
                          className="blog-image-box-item object-cover"
                        />
                        <img
                          src={`https://rentrax.com/wp-content/uploads/2021/11/You-can-manage-a-large-fleet-with-the-benefits-of-online-car-rental-software.jpg`}
                          height={500}
                          alt="blog"
                          className="blog-image-box-item object-cover"
                        />
                      </div>
                    </Link>
                  </div>
                  <div className="blog-info">
                    <h4 className="blog-meta">
                      <Link href={`/blog-detail-1`}>
                        Published on . 02 May 2023.
                      </Link>
                      .
                    </h4>
                    <h5>
                      <Link href={`/blog-detail-1`} className="blog-title">
                        How Important Is the Auty Cloud for Your Car Rental
                        Business
                      </Link>
                    </h5>
                    <Link href={`/blog-detail-1`} className="blog-btn">
                      Read more
                      <span>
                        <BsArrowUpRight />
                      </span>
                    </Link>
                  </div>
                </article>
              </div>
            </>
            <>
              <div className="col-xxl-6 col-xl-6 col-lg-6">
                <article className="blog-item my-2">
                  <div className="blog-image-wrapper">
                    <Link href={`/blog-detail-2`}>
                      <div className="blog-image-box">
                        <img
                          src={`https://i.pinimg.com/564x/d2/ff/1f/d2ff1fcabae5d628536d4321da566cab.jpg`}
                          height={500}
                          alt="blog"
                          className="blog-image-box-item object-cover"
                        />
                        <img
                          src={`https://i.pinimg.com/564x/d2/ff/1f/d2ff1fcabae5d628536d4321da566cab.jpg`}
                          height={500}
                          alt="blog"
                          className="blog-image-box-item object-cover"
                        />
                      </div>
                    </Link>
                  </div>
                  <div className="blog-info">
                    <h4 className="blog-meta">
                      <Link href={`/blog-detail-2`}>
                        Published on . 02 May 2023.
                      </Link>
                      .
                    </h4>
                    <h5>
                      <Link href={`/blog-detail-2`} className="blog-title">
                        Elevating Your Car Rental Business to New Heights
                      </Link>
                    </h5>
                    <Link href={`/blog-detail-2`} className="blog-btn">
                      Read more
                      <span>
                        <BsArrowUpRight />
                      </span>
                    </Link>
                  </div>
                </article>
              </div>
            </>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Blog;
