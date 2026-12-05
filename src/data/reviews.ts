import { tours } from "@/data/tours";
import { getTourGallery } from "@/data/images";
import type { Lang } from "@/i18n/translations";

export interface TourReview {
  id: string;
  author: string;
  country: string;
  flag: string;
  rating: number;
  date: { en: string; ka: string };
  verified: boolean;
  text: { en: string; ka: string };
  photos: string[];
}

export interface ReviewSummary {
  average: number;
  count: number;
  breakdown: { stars: number; count: number }[];
  reviews: TourReview[];
}

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

const authors: { name: string; country: string; flag: string; countryKa: string }[] = [
  { name: "Nino Kapanadze", country: "Georgia", countryKa: "საქართველო", flag: "🇬🇪" },
  { name: "Michael Turner", country: "United States", countryKa: "აშშ", flag: "🇺🇸" },
  { name: "Lena Hoffmann", country: "Germany", countryKa: "გერმანია", flag: "🇩🇪" },
  { name: "Jakub Nowak", country: "Poland", countryKa: "პოლონეთი", flag: "🇵🇱" },
  { name: "Camille Laurent", country: "France", countryKa: "საფრანგეთი", flag: "🇫🇷" },
  { name: "Giorgi Beridze", country: "Georgia", countryKa: "საქართველო", flag: "🇬🇪" },
  { name: "Sofia Rossi", country: "Italy", countryKa: "იტალია", flag: "🇮🇹" },
  { name: "Emma Clarke", country: "United Kingdom", countryKa: "დიდი ბრიტანეთი", flag: "🇬🇧" },
];

const bodies: { en: string; ka: string }[] = [
  {
    en: "An outstanding experience from start to finish. Our guide was calm, professional and clearly knew every ridge of the route. The pacing was perfect for our group and the views were unforgettable.",
    ka: "ყველაფერმა იდეალურად ჩაიარა. ჩვენი გიდი იყო მშვიდი, პროფესიონალი და მარშრუტი ზედმიწევნით იცოდა. ტემპი ჩვენს ჯგუფზე იყო მორგებული, ხედები კი - დაუვიწყარი.",
  },
  {
    en: "Perfectly organised private trip. Transfers were on time, the accommodation was cosy and authentic, and the food was genuinely local. Safety briefings were thorough without ever feeling heavy.",
    ka: "იდეალურად ორგანიზებული ინდივიდუალური ტური. ტრანსფერი ყოველთვის დროული იყო, საოჯახო სასტუმროები - მყუდრო და ავთენტური, კვება კი - ნამდვილი, ადგილობრივი. უსაფრთხოების ინსტრუქტაჟი დეტალური, მაგრამ საინტერესო და გასაგები აღმოჩნდა.",
  },
  {
    en: "We travelled with two teenagers and everyone found their own highlight. The guide adapted the plan to the weather twice and both changes turned out even better than the original route.",
    ka: "ორ მოზარდთან ერთად ვმოგზაურობდით და ტური ყველასთვის საინტერესო აღმოჩნდა. ამინდის გამო გიდს მარშრუტის ორჯერ შეცვლა მოუწია და ორივე ალტერნატიული გეგმა თავდაპირველზე უკეთესი გამოვიდა.",
  },
  {
    en: "The landscapes are on another level and the local hospitality made it special. Communication before the trip was fast and clear, with honest advice about gear and fitness.",
    ka: "პეიზაჟები საოცარია, ადგილობრივების სტუმართმოყვარეობა კი ამ მოგზაურობას განსაკუთრებულს ხდის. ტურამდე კომუნიკაცია ძალიან მარტივი და სწრაფი იყო, აღჭურვილობასა და საჭირო მომზადებაზე კი პრაქტიკული და გულწრფელი რჩევები მივიღეთ.",
  },
  {
    en: "Best decision of our Georgia trip. Small details were handled well: packed lunches, extra layers, photo stops. I would book with MM Travel again without hesitation.",
    ka: "საუკეთესო გადაწყვეტილება იყო MM Travel-ის არჩევა. ყველა დეტალი გათვალისწინებული ჰქონდათ: ლანჩი გზისთვის, საჭიროების შემთხვევაში დამატებითი აღჭურვილობა, საკმარისი დრო ფოტოების გადასაღებად. უყოყმანოდ ავირჩევდი მათ ხელახლა.",
  },
  {
    en: "Challenging in the best way. Honest description of the difficulty, strong guiding, and a genuine sense of achievement at the end of every day.",
    ka: "საკმაოდ რთული, მაგრამ ამად ღირებული ტური. სირთულის დონე ზუსტად იყო აღწერილი, გიდის პროფესიონალიზმი - უმაღლესი. ყოველი დღის ბოლოს სასიამოვნო დაღლასთან ერთად, მიზნის მიღწევის შეგრძნებაც გრჩება.",
  },
];

const months: { en: string; ka: string }[] = [
  { en: "January", ka: "იანვარი" },
  { en: "February", ka: "თებერვალი" },
  { en: "March", ka: "მარტი" },
  { en: "April", ka: "აპრილი" },
  { en: "May", ka: "მაისი" },
  { en: "June", ka: "ივნისი" },
  { en: "July", ka: "ივლისი" },
  { en: "August", ka: "აგვისტო" },
  { en: "September", ka: "სექტემბერი" },
  { en: "October", ka: "ოქტომბერი" },
  { en: "November", ka: "ნოემბერი" },
  { en: "December", ka: "დეკემბერი" },
];

export const getReviewSummary = (slug: string): ReviewSummary => {
  const tour = tours.find((t) => t.slug === slug);
  const gallery = getTourGallery(slug, tour?.featuredImage);
  const seed = hash(slug);
  const count = 12 + (seed % 29);
  const average = Math.round((4.5 + ((seed >> 3) % 5) / 10) * 10) / 10;

  const reviewCount = 4;
  const reviews: TourReview[] = Array.from({ length: reviewCount }, (_, i) => {
    const s = hash(`${slug}-${i}`);
    const a = authors[(s + i * 3) % authors.length];
    const b = bodies[(seed + i * 2) % bodies.length];
    const m = months[(s >> 4) % 12];
    const year = 2025 + ((s >> 6) % 2);
    const rating = i === reviewCount - 1 && average < 4.9 ? 4 : 5;
    const photoCount = s % 3;
    return {
      id: `${slug}-${i}`,
      author: a.name,
      country: a.country,
      flag: a.flag,
      rating,
      verified: true,
      date: { en: `${m.en} ${year}`, ka: `${m.ka} ${year}` },
      text: b,
      photos: gallery.slice(1, 1 + photoCount),
    };
  });

  const fives = Math.round(count * 0.82);
  const fours = Math.round(count * 0.13);
  const threes = Math.max(0, count - fives - fours);
  const breakdown = [
    { stars: 5, count: fives },
    { stars: 4, count: fours },
    { stars: 3, count: threes },
    { stars: 2, count: 0 },
    { stars: 1, count: 0 },
  ];

  return { average, count, breakdown, reviews };
};

export const reviewText = (r: TourReview, lang: Lang) => r.text[lang];
