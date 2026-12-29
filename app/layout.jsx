import "./globals.css";
import SparkleCursor from "@/components/ui/SparkleCursor";
import { DM_Sans } from "next/font/google";
import Script from "next/script";
import Providers from "@/providers/providers";
import { pageSeo } from "@/config/seo";
import { JsonLd, siteSchema } from "@/lib/seo/jsonLd";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo/site";

// Fallback for pages without their own entry in config/seo.js. metadataBase
// turns every relative canonical and og:url into the live domain.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: pageSeo["/"].title,
    template: "%s | CreativePixels",
  },
  description: pageSeo["/"].description,
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_GB",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE] },
};

const feedbucketKey = process.env.NEXT_PUBLIC_FEEDBUCKET_KEY;

// Google Tag Manager container. GA4 and any other tags are set up inside GTM.
const GTM_ID = "GTM-B8FV6K69";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={dmSans.variable}>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <JsonLd data={siteSchema()} />

        <Providers>{children}</Providers>

        {/* {!feedbucketKey && (
          <SparkleCursor
            arrowFrom="#9D9D9D"
            arrowTo="#B5B5B5"
            sparkleFrom="#9D9D9D"
            sparkleTo="#C4C4C4"
          />
        )} */}

        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>

        {feedbucketKey && (
          <Script
            src="https://cdn.feedbucket.app/assets/feedbucket.js"
            data-feedbucket={feedbucketKey}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
