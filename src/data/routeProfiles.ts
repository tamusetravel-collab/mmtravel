export interface ElevationPoint {
  label: { en: string; ka: string };
  altitudeM: number;
  day?: string;
}

export interface RouteProfile {
  mapUrl: string;
  distanceLabel?: { en: string; ka: string };
  maxAltitudeM: number;
  points: ElevationPoint[];
}

export const routeProfiles: Record<string, RouteProfile> = {
  "mount-kazbek-5054m-climb": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Mount+Kazbek+Bethlemi+Hut+Georgia",
    distanceLabel: { en: "38 km round-trip", ka: "38 კმ (ორივე მიმართულება)" },
    maxAltitudeM: 5054,
    points: [
      { label: { en: "Stepantsminda", ka: "სტეფანწმინდა" }, altitudeM: 1750, day: "D1" },
      { label: { en: "Gergeti Trinity", ka: "გერგეტის სამება" }, altitudeM: 2170, day: "D2" },
      { label: { en: "Altihut", ka: "ალტიჰათი" }, altitudeM: 3014, day: "D2" },
      { label: { en: "Bethlemi Hut", ka: "ბეთლემის ქოხი" }, altitudeM: 3653, day: "D3" },
      { label: { en: "Acclimatization", ka: "აკლიმატიზაცია" }, altitudeM: 4200, day: "D4" },
      { label: { en: "Mt. Kazbek Summit", ka: "მყინვარწვერი" }, altitudeM: 5054, day: "D5" },
      { label: { en: "Stepantsminda", ka: "სტეფანწმინდა" }, altitudeM: 1750, day: "D6" },
    ],
  },
  "okrotskali-lakes-3-day-trek": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Okrotskali+Lake+Svaneti+Georgia",
    distanceLabel: { en: "32 km total", ka: "32 კმ სულ" },
    maxAltitudeM: 2630,
    points: [
      { label: { en: "Khaishi / Trailhead", ka: "ხაიში / საწყისი" }, altitudeM: 1150, day: "D1" },
      { label: { en: "Subalpine Camp", ka: "სუბალპური ბანაკი" }, altitudeM: 2050, day: "D1" },
      { label: { en: "Big Okrotskali", ka: "დიდი ოქროწყალი" }, altitudeM: 2400, day: "D2" },
      { label: { en: "Border Ridge / Small Lake", ka: "სასაზღვრო ქედი / პატარა ტბა" }, altitudeM: 2630, day: "D2" },
      { label: { en: "Trailhead Finish", ka: "დასასრული" }, altitudeM: 1150, day: "D3" },
    ],
  },
  "black-rock-lake-3-day-trek": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Black+Rock+Lake+Lagodekhi+Georgia",
    distanceLabel: { en: "42 km loop", ka: "42 კმ წრიული" },
    maxAltitudeM: 2950,
    points: [
      { label: { en: "Lagodekhi Visitor Center", ka: "ლაგოდეხის ვიზიტორთა ცენტრი" }, altitudeM: 500, day: "D1" },
      { label: { en: "Meteo Shelter", ka: "მეტეოს თავშესაფარი" }, altitudeM: 1950, day: "D1" },
      { label: { en: "Black Rock Lake", ka: "შავი კლდეების ტბა" }, altitudeM: 2800, day: "D2" },
      { label: { en: "High Ridge Pass", ka: "მაღალი ქედი" }, altitudeM: 2950, day: "D2" },
      { label: { en: "Demidovi Shelter", ka: "დემიდოვის თავშესაფარი" }, altitudeM: 2650, day: "D2" },
      { label: { en: "Lagodekhi Exit", ka: "ლაგოდეხი" }, altitudeM: 500, day: "D3" },
    ],
  },
  "mtirala-national-park-2-day-trek": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Mtirala+National+Park+Georgia",
    distanceLabel: { en: "18 km total", ka: "18 კმ სულ" },
    maxAltitudeM: 1250,
    points: [
      { label: { en: "Chakvistavi", ka: "ჩაქვისთავი" }, altitudeM: 320, day: "D1" },
      { label: { en: "Tsablnari Waterfall", ka: "წაბლნარის ჩანჩქერი" }, altitudeM: 540, day: "D1" },
      { label: { en: "Forest Ridge Camp", ka: "ტყის ქედი / კოტეჯი" }, altitudeM: 1120, day: "D1" },
      { label: { en: "Mtirala Viewpoint", ka: "მტირალას ხედი" }, altitudeM: 1250, day: "D2" },
      { label: { en: "Chakvistavi", ka: "ჩაქვისთავი" }, altitudeM: 320, day: "D2" },
    ],
  },
  "mestia-to-ushguli-4-day-classical-trek": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Mestia+to+Ushguli+Trek+Georgia",
    distanceLabel: { en: "58 km total", ka: "58 კმ სულ" },
    maxAltitudeM: 2720,
    points: [
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500, day: "D1" },
      { label: { en: "Zhabeshi", ka: "ჟაბეში" }, altitudeM: 1680, day: "D1" },
      { label: { en: "Adishi", ka: "ადიში" }, altitudeM: 2040, day: "D2" },
      { label: { en: "Chkhunderi Pass", ka: "ჩხუნდერის უღელტეხილი" }, altitudeM: 2720, day: "D3" },
      { label: { en: "Iprali", ka: "იფრალი" }, altitudeM: 1880, day: "D3" },
      { label: { en: "Ushguli", ka: "უშგული" }, altitudeM: 2100, day: "D4" },
    ],
  },
  "trek-to-tobavarchkhili-lake": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Tobavarchkhili+Lake+Georgia",
    distanceLabel: { en: "62 km total", ka: "62 კმ სულ" },
    maxAltitudeM: 2850,
    points: [
      { label: { en: "Mukhuri / Base", ka: "მუხური / საწყისი" }, altitudeM: 1100, day: "D1" },
      { label: { en: "Natipuru Hut", ka: "ნათიფურუს ქოხი" }, altitudeM: 1850, day: "D1" },
      { label: { en: "Okhoje Lake", ka: "ოხოჯეს ტბა" }, altitudeM: 2560, day: "D2" },
      { label: { en: "Tobavarchkhili Lake", ka: "ტობავარჩხილის ტბა" }, altitudeM: 2650, day: "D3" },
      { label: { en: "High Pass", ka: "მაღალი უღელტეხილი" }, altitudeM: 2850, day: "D4" },
      { label: { en: "Skuri / Magana", ka: "სკური / მაგანა" }, altitudeM: 900, day: "D5" },
    ],
  },
  "trek-to-kelitsadi-lake": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kelitsadi+Lake+Kazbegi+Georgia",
    distanceLabel: { en: "34 km total", ka: "34 კმ სულ" },
    maxAltitudeM: 3320,
    points: [
      { label: { en: "Truso Valley", ka: "თრუსოს ხეობა" }, altitudeM: 2100, day: "D1" },
      { label: { en: "Khorisari Pass", ka: "ხორისარის უღელტეხილი" }, altitudeM: 3320, day: "D1" },
      { label: { en: "Kelitsadi Lake", ka: "ყელიწადის ტბა" }, altitudeM: 3060, day: "D2" },
      { label: { en: "Esi Pass", ka: "ესის უღელტეხილი" }, altitudeM: 3250, day: "D3" },
      { label: { en: "Truso Exit", ka: "თრუსოს ხეობა" }, altitudeM: 2100, day: "D3" },
    ],
  },
  "koruldi-lakes-trek-adventure-svanetis-majestic-alpine-gem": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Koruldi+Lakes+Mestia+Georgia",
    distanceLabel: { en: "16 km round-trip", ka: "16 კმ (ორივე მიმართულება)" },
    maxAltitudeM: 2740,
    points: [
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500 },
      { label: { en: "Cross Viewpoint", ka: "ჯვრის გადასახედი" }, altitudeM: 2200 },
      { label: { en: "Koruldi Lakes", ka: "ქორულდის ტბები" }, altitudeM: 2740 },
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500 },
    ],
  },
  "chalaadi-glacier-hike-svanetis-beginner-friendly-glacier-trek": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Chalaadi+Glacier+Mestia+Georgia",
    distanceLabel: { en: "6 km round-trip", ka: "6 კმ (ორივე მიმართულება)" },
    maxAltitudeM: 1920,
    points: [
      { label: { en: "Suspension Bridge", ka: "დაკიდული ხიდი" }, altitudeM: 1620 },
      { label: { en: "Pine Forest", ka: "წიწვოვანი ტყე" }, altitudeM: 1780 },
      { label: { en: "Chalaadi Glacier", ka: "ჭალაადის მყინვარი" }, altitudeM: 1920 },
      { label: { en: "Bridge Finish", ka: "დასასრული" }, altitudeM: 1620 },
    ],
  },
  "kakhisi-lake-trek": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kakhisi+Lake+Borjomi+Georgia",
    distanceLabel: { en: "20 km total", ka: "20 კმ სულ" },
    maxAltitudeM: 1752,
    points: [
      { label: { en: "Dabazveli", ka: "დაბაძველი" }, altitudeM: 1200, day: "D1" },
      { label: { en: "Kakhisi Lake", ka: "კახისის ტბა" }, altitudeM: 1752, day: "D1" },
      { label: { en: "Tsero Lake", ka: "წეროს ტბა" }, altitudeM: 1720, day: "D2" },
      { label: { en: "Chobiskhevi", ka: "ჭობისხევი" }, altitudeM: 920, day: "D2" },
    ],
  },
  "10-day-svaneti-trekking-tour": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Svaneti+Trekking+Mestia+Ushguli+Georgia",
    distanceLabel: { en: "115 km total", ka: "115 კმ სულ" },
    maxAltitudeM: 2950,
    points: [
      { label: { en: "Etseri", ka: "ეცერი" }, altitudeM: 1650, day: "D1" },
      { label: { en: "Baki Pass", ka: "ბაქის უღელტეხილი" }, altitudeM: 2450, day: "D2" },
      { label: { en: "Guli Pass", ka: "გულის უღელტეხილი" }, altitudeM: 2950, day: "D4" },
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500, day: "D5" },
      { label: { en: "Chkhunderi Pass", ka: "ჩხუნდერის უღელტეხილი" }, altitudeM: 2720, day: "D8" },
      { label: { en: "Ushguli", ka: "უშგული" }, altitudeM: 2100, day: "D9" },
    ],
  },
};

export const getRouteProfile = (slug: string): RouteProfile | null =>
  routeProfiles[slug] ?? null;
