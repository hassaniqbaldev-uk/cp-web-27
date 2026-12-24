import "./globals.css";
import SparkleCursor from "@/components/ui/SparkleCursor";
import { DM_Sans } from "next/font/google";
import Script from "next/script";
import Providers from "@/providers/providers";
import { pageSeo } from "@/config/seo";

// Fallback for pages without their own entry in config/seo.js.
export const metadata = {
  title: {
    default: pageSeo["/"].title,
    template: "%s | CreativePixels",
  },
  description: pageSeo["/"].description,
};

const feedbucketKey = process.env.NEXT_PUBLIC_FEEDBUCKET_KEY;

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body>
        <Providers>{children}</Providers>

        {/* {!feedbucketKey && (
          <SparkleCursor
            arrowFrom="#9D9D9D"
            arrowTo="#B5B5B5"
            sparkleFrom="#9D9D9D"
            sparkleTo="#C4C4C4"
          />
        )} */}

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
