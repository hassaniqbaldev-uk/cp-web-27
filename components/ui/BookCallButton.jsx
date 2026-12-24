"use client";

import { CAL_LINK, CAL_NAMESPACE } from "@/lib/cal";
import { useEffect } from "react";

export default function BookCallButton({ className = "", children, ...props }) {
  useEffect(() => {
    (async () => {
      const { getCalApi } = await import("@calcom/embed-react");
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });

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
    <button
      type="button"
      data-cal-namespace={CAL_NAMESPACE}
      data-cal-link={CAL_LINK}
      data-cal-config='{"layout":"month_view","theme":"dark"}'
      className={`inline-flex cursor-pointer items-center justify-center ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
