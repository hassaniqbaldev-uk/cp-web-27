// Pushes events to Google Tag Manager's dataLayer. GTM decides which tags
// fire (GA4, Google Ads, Meta) and respects cookie consent, so nothing here
// needs to know about consent.
export const track = (event, params = {}) => {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
};

// A form sent successfully. form_name says which form (e.g. "contact",
// "seo_check"), so each can be counted as its own conversion in GTM.
export const trackLead = (formName) =>
  track("generate_lead", {
    form_name: formName,
    page_path: window.location.pathname,
  });
