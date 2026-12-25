import { LOCALE } from "@config";

/** Always UTC, so a page built in one time zone and read in another agree. */
export default function formatDate(
  date: Date | string,
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  }
) {
  return new Date(date).toLocaleDateString(LOCALE.langTag, {
    ...options,
    timeZone: "UTC",
  });
}
