export type DepartureMonth = "jun" | "jul" | "aug" | "sep";

export interface GroupDeparture {
  id: string;
  tourSlug: string;
  month: DepartureMonth;
  dateLabel: { en: string; ka: string };
  durationShort: { en: string; ka: string };
  minGroup: number;
  maxSpots: number;
  bookedSpots: number;
  /** Group size used to display the per-person group rate in the live calculator */
  groupPricePax: number;
  featuredOnHome?: boolean;
}

export const DEPARTURE_MONTHS: { key: DepartureMonth | "all"; label: { en: string; ka: string } }[] = [
  { key: "all", label: { en: "All Dates", ka: "ყველა თარიღი" } },
  { key: "jun", label: { en: "June", ka: "ივნისი" } },
  { key: "jul", label: { en: "July", ka: "ივლისი" } },
  { key: "aug", label: { en: "August", ka: "აგვისტო" } },
  { key: "sep", label: { en: "September", ka: "სექტემბერი" } },
];

/**
 * Fixed Group Departures Calendar (6 flagship tours).
 * Update `bookedSpots` as guests reserve seats - status flips automatically:
 * bookedSpots >= maxSpots => Full
 * bookedSpots >= minGroup => Guaranteed
 * otherwise => Open to Join (shows how many more guests confirm the departure)
 */
export const groupDepartures: GroupDeparture[] = [
  {
    id: "mu-jun-18",
    tourSlug: "mestia-to-ushguli-4-day-classical-trek",
    month: "jun",
    dateLabel: { en: "Jun 18 - 21", ka: "18 - 21 ივნისი" },
    durationShort: { en: "4 Days", ka: "4 დღე" },
    minGroup: 4,
    maxSpots: 8,
    bookedSpots: 0,
    groupPricePax: 6,
    featuredOnHome: true,
  },
  {
    id: "kazbek-jul-05",
    tourSlug: "mount-kazbek-5054m-climb",
    month: "jul",
    dateLabel: { en: "Jul 5 - 11", ka: "5 - 11 ივლისი" },
    durationShort: { en: "7 Days", ka: "7 დღე" },
    minGroup: 3,
    maxSpots: 6,
    bookedSpots: 0,
    groupPricePax: 6,
    featuredOnHome: true,
  },
  {
    id: "svaneti5-jun-25",
    tourSlug: "5-day-svaneti-cultural-hiking-tour-explore-georgias-mountain-heritage",
    month: "jun",
    dateLabel: { en: "Jun 25 - 29", ka: "25 - 29 ივნისი" },
    durationShort: { en: "5 Days", ka: "5 დღე" },
    minGroup: 4,
    maxSpots: 8,
    bookedSpots: 0,
    groupPricePax: 6,
    featuredOnHome: true,
  },
  {
    id: "toba-jul-22",
    tourSlug: "trek-to-tobavarchkhili-lake",
    month: "jul",
    dateLabel: { en: "Jul 22 - 26", ka: "22 - 26 ივლისი" },
    durationShort: { en: "5 Days", ka: "5 დღე" },
    minGroup: 4,
    maxSpots: 8,
    bookedSpots: 0,
    groupPricePax: 6,
    featuredOnHome: true,
  },
  {
    id: "tusheti-jul-09",
    tourSlug: "tusheti-4-day-overland-adventure",
    month: "jul",
    dateLabel: { en: "Jul 9 - 12", ka: "9 - 12 ივლისი" },
    durationShort: { en: "4 Days", ka: "4 დღე" },
    minGroup: 4,
    maxSpots: 6,
    bookedSpots: 0,
    groupPricePax: 6,
    featuredOnHome: true,
  },
  {
    id: "guria-adjara-jun-12",
    tourSlug: "overland-guria-to-upper-adjara",
    month: "jun",
    dateLabel: { en: "Jun 12 - 13", ka: "12 - 13 ივნისი" },
    durationShort: { en: "2 Days", ka: "2 დღე" },
    minGroup: 4,
    maxSpots: 6,
    bookedSpots: 0,
    groupPricePax: 6,
    featuredOnHome: true,
  },
  {
    id: "mu-aug-06",
    tourSlug: "mestia-to-ushguli-4-day-classical-trek",
    month: "aug",
    dateLabel: { en: "Aug 6 - 9", ka: "6 - 9 აგვისტო" },
    durationShort: { en: "4 Days", ka: "4 დღე" },
    minGroup: 4,
    maxSpots: 8,
    bookedSpots: 0,
    groupPricePax: 6,
  },
  {
    id: "kazbek-aug-12",
    tourSlug: "mount-kazbek-5054m-climb",
    month: "aug",
    dateLabel: { en: "Aug 12 - 18", ka: "12 - 18 აგვისტო" },
    durationShort: { en: "7 Days", ka: "7 დღე" },
    minGroup: 3,
    maxSpots: 6,
    bookedSpots: 0,
    groupPricePax: 6,
  },
  {
    id: "toba-aug-19",
    tourSlug: "trek-to-tobavarchkhili-lake",
    month: "aug",
    dateLabel: { en: "Aug 19 - 23", ka: "19 - 23 აგვისტო" },
    durationShort: { en: "5 Days", ka: "5 დღე" },
    minGroup: 4,
    maxSpots: 8,
    bookedSpots: 0,
    groupPricePax: 6,
  },
  {
    id: "guria-adjara-aug-28",
    tourSlug: "overland-guria-to-upper-adjara",
    month: "aug",
    dateLabel: { en: "Aug 28 - 29", ka: "28 - 29 აგვისტო" },
    durationShort: { en: "2 Days", ka: "2 დღე" },
    minGroup: 4,
    maxSpots: 6,
    bookedSpots: 0,
    groupPricePax: 6,
  },
  {
    id: "tusheti-sep-03",
    tourSlug: "tusheti-4-day-overland-adventure",
    month: "sep",
    dateLabel: { en: "Sep 3 - 6", ka: "3 - 6 სექტემბერი" },
    durationShort: { en: "4 Days", ka: "4 დღე" },
    minGroup: 4,
    maxSpots: 6,
    bookedSpots: 0,
    groupPricePax: 6,
  },
  {
    id: "svaneti5-sep-10",
    tourSlug: "5-day-svaneti-cultural-hiking-tour-explore-georgias-mountain-heritage",
    month: "sep",
    dateLabel: { en: "Sep 10 - 14", ka: "10 - 14 სექტემბერი" },
    durationShort: { en: "5 Days", ka: "5 დღე" },
    minGroup: 4,
    maxSpots: 8,
    bookedSpots: 0,
    groupPricePax: 6,
  },
];
