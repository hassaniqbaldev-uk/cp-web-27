// "18 Dec 2026". UTC so the server and the browser always print the same day.
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const formatPostDate = (date) => dateFormat.format(new Date(date));
