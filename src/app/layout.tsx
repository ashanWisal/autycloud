// import "./globals.css";
// import "bootstrap/dist/css/bootstrap.min.css";
// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import Script from "next/script";

// // export const metadata: Metadata = {
// //   title:
// //     "AutyCloud: Streamlined Car Rental Management Software & CRM Solutions",
// //   description:
// //     "Enhance your car rental business efficiency with AutyCloud's comprehensive management software and CRM solutions. Streamline operations, manage reservations, and boost growth with our user-friendly platform",
// // };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <>
//       <Script
//         strategy="lazyOnload"
//         src={`https://www.googletagmanager.com/gtag/js?id=G-8F13FEB2H3`}
//       />

//       <Script strategy="lazyOnload" id="G-8F13FEB2H3">
//         {`
//                      window.dataLayer = window.dataLayer || [];
//                      function gtag(){dataLayer.push(arguments);}
//                      gtag('js', new Date());
//                      gtag('config', 'G-8F13FEB2H3');
//                 `}
//       </Script>

//       <html lang="en">
//         <Script
//           strategy="lazyOnload"
//           src={`https://www.googletagmanager.com/gtag/js?id=G-SDZ9G3GFP5`}
//         />
//         <Script strategy="lazyOnload" id="6382138766">
//           {`
//                     window.dataLayer = window.dataLayer || [];
//                     function gtag(){dataLayer.push(arguments);}
//                     gtag('js', new Date());
//                     gtag('config', 'G-SDZ9G3GFP5', {
//                     page_path: window.location.pathname,
//                     });
//                 `}
//         </Script>

//         <Script id="microsoft-clarity" strategy="afterInteractive">
//           {`
//           (function(c,l,a,r,i,t,y){
//               c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
//               t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
//               y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
//           })(window, document, "clarity", "script", "pbtkjumjmk");
//         `}
//         </Script>

//         <body>
//           <div className="">{children}</div>
//         </body>
//       </html>
//     </>
//   );
// }


import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import type { Metadata } from "next";
import Script from "next/script";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Google Analytics (existing) */}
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
        {/* Google Analytics second ID (existing) */}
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

        {/* Microsoft Clarity (existing) */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "pbtkjumjmk");
          `}
        </Script>

        {/* Google Tag Manager Script */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-TGNWRTVP');
          `}
        </Script>

        <body>
          {/* Google Tag Manager (noscript) iframe */}
          <noscript>
            <iframe
              src="https://www.googletagmanager.com/ns.html?id=GTM-TGNWRTVP"
              height="0"
              width="0"
              className="gtm-noscript-iframe"
            />
          </noscript>

          <div className="">{children}</div>
        </body>
      </html>
    </>
  );
}
