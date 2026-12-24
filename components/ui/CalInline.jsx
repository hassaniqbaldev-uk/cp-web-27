"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { CAL_LINK } from "@/lib/cal";
import { useEffect } from "react";

// Its own namespace, so the pop-up buttons on the same page keep theirs.
const NAMESPACE = "15min-inline";

// The 15-minute booking calendar shown in the page, with the same theme as
// the BookCallButton pop-up.
const CalInline = ({ className = "" }) => {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: NAMESPACE });

      cal("ui", {
        theme: "dark",
        cssVarsPerTheme: {
          light: { "cal-brand": "#292929" },
          dark: { "cal-brand": "#FF37B3" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <Cal
      namespace={NAMESPACE}
      calLink={CAL_LINK}
      config={{ layout: "month_view", theme: "dark" }}
      className={className}
      style={{ width: "100%" }}
    />
  );
};

export default CalInline;
