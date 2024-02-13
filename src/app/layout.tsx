import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
 

export const metadata: Metadata = {
  title: "Auto UpScale",
  description: "Rental Cars",
};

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

      <Script strategy="lazyOnload" id='G-8F13FEB2H3'>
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
      <Script strategy="lazyOnload" id='6382138766'>
        {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', 'G-SDZ9G3GFP5', {
                    page_path: window.location.pathname,
                    });
                `}
      </Script>

      <body>
        <div className="">{children}</div>
      </body>
    </html>
    </>
  );
}
