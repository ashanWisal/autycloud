// src/app/layout.tsx
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles/font.css";
import Script from "next/script";
import Image from "next/image";
import type { Metadata } from "next";

// Optional: Define metadata for SEO
export const metadata: Metadata = {
  title: "AutyCloud Landing Page",
  description: "Landing page with analytics integration",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Facebook Meta Tags */}
        <meta property="og:url" content="https://www.autycloud.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Auty Cloud | Smart Car Rental Management & CRM Software" />
        <meta property="og:description" content="Auty Cloud offers smart car rental management and CRM solutions to streamline bookings, monitor fleets, and enhance customer experience—all in one platform." />
        <meta property="og:image" content="https://opengraph.b-cdn.net/production/images/8cf7ad56-994b-487d-9ad3-4346a0b9a382.png?token=sD8mzcAPY-yLNiUXGqUQ6DG61yNPPprh4-KCISQ66CQ&height=1200&width=1200&expires=33291585650" />
        
        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:domain" content="autycloud.com" />
        <meta property="twitter:url" content="https://www.autycloud.com/" />
        <meta name="twitter:title" content="Auty Cloud | Smart Car Rental Management & CRM Software" />
        <meta name="twitter:description" content="Auty Cloud offers smart car rental management and CRM solutions to streamline bookings, monitor fleets, and enhance customer experience—all in one platform." />
        <meta name="twitter:image" content="https://opengraph.b-cdn.net/production/images/8cf7ad56-994b-487d-9ad3-4346a0b9a382.png?token=sD8mzcAPY-yLNiUXGqUQ6DG61yNPPprh4-KCISQ66CQ&height=1200&width=1200&expires=33291585650" />
        
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-P9CMTC6X');
          `}
        </Script>

        {/* Google Analytics - First ID */}
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-8F13FEB2H3"
        />
        <Script strategy="lazyOnload" id="google-analytics-1">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-8F13FEB2H3');
          `}
        </Script>

        {/* Google Analytics - Second ID */}
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-SDZ9G3GFP5"
        />
        <Script strategy="lazyOnload" id="google-analytics-2">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-SDZ9G3GFP5', {
              page_path: window.location.pathname,
            });
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "pbtkjumjmk");
          `}
        </Script>

        {/* TikTok Pixel */}
        <Script id="tiktok-pixel" strategy="afterInteractive">
          {`
            !function (w, d, t) {
              w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];
              ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],
              ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};
              for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);
              ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};
              ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;
                ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};
                n=document.createElement("script");
                n.type="text/javascript";
                n.async=!0;
                n.src=r+"?sdkid="+e+"&lib="+t;
                e=document.getElementsByTagName("script")[0];
                e.parentNode.insertBefore(n,e);
              };
              ttq.load('D0O4L7JC77U62AHA92PG');
              ttq.page();
            }(window, document, 'ttq');
          `}
        </Script>

        {/* Facebook Meta Pixel */}
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1182855123861391');
            fbq('track', 'PageView');
            fbq('track', 'ViewContent');
          `}
        </Script>

        {/* Facebook Pixel fallback */}
        <noscript>
          <Image
            alt="Facebook Pixel"
            height={1}
            width={1}
            src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1"
            className="hidden-img"
          />
        </noscript>
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-P9CMTC6X"
        height="0" width="0" style={{display: 'none', visibility: 'hidden'}}></iframe></noscript>
        {/* End Google Tag Manager (noscript) */}
        
        <div>{children}</div>
      </body>
    </html>
  );
}
