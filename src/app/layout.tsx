import { QueryClient } from "@tanstack/react-query";
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";

// export const metadata: Metadata = {
//   title:
//     "AutyCloud: Streamlined Car Rental Management Software & CRM Solutions",
//   description:
//     "Enhance your car rental business efficiency with AutyCloud's comprehensive management software and CRM solutions. Streamline operations, manage reservations, and boost growth with our user-friendly platform",
// };

// const queryClient=new QueryClient();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  
  return (
    <>
      <Script
        strategy="lazyOnload"
        src={`https://www.googletagmanager.com/gtag/js?id=G-8F13FEB2H3`}
      />

      <Script strategy="lazyOnload" id="G-8F13FEB2H3">
        {`
                     window.dataLayer = window.dataLayer || [];
                     function gtag(){dataLayer.push(arguments);}
                     gtag('js', new Date());
                     gtag('config', 'G-8F13FEB2H3');
                `}
      </Script>

      <html lang="en">
        <Script
          strategy="lazyOnload"
          src={`https://www.googletagmanager.com/gtag/js?id=G-SDZ9G3GFP5`}
        />
        <Script strategy="lazyOnload" id="6382138766">
          {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', 'G-SDZ9G3GFP5', {
                    page_path: window.location.pathname,
                    });
                `}
        </Script>

        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
          (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "pbtkjumjmk");
        `}
        </Script>

        <body>
          <div className="">{children}</div>
        </body>
      </html>
    </>
  );
}
