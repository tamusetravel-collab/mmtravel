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
  "mount-tetnuldi-4858m-climb": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Mount+Tetnuldi+Svaneti+Georgia",
    maxAltitudeM: 4858,
    points: [
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500, day: "D1" },
      { label: { en: "Tetnuldi Ridge", ka: "თეთნულდის ქედი" }, altitudeM: 2600, day: "D2" },
      { label: { en: "Camp 1", ka: "ბანაკი 1" }, altitudeM: 3050, day: "D2" },
      { label: { en: "High Camp", ka: "მაღალი ბანაკი" }, altitudeM: 3800, day: "D3" },
      { label: { en: "Tetnuldi Summit", ka: "თეთნულდი" }, altitudeM: 4858, day: "D4" },
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500, day: "D5" },
    ],
  },
  "mount-laila-4008m-climb": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Mount+Laila+Svaneti+Georgia",
    maxAltitudeM: 4008,
    points: [
      { label: { en: "Tskhumari", ka: "ცხუმარი" }, altitudeM: 1480, day: "D1" },
      { label: { en: "Chizdi Pass Camp", ka: "ჩიზდის ბანაკი" }, altitudeM: 2900, day: "D1" },
      { label: { en: "Laila Base Camp", ka: "ლაილას ბანაკი" }, altitudeM: 3150, day: "D2" },
      { label: { en: "Mount Laila", ka: "მწვ. ლაილა" }, altitudeM: 4008, day: "D3" },
      { label: { en: "Tskhumari", ka: "ცხუმარი" }, altitudeM: 1480, day: "D4" },
    ],
  },
  "chaukhi-massif-juta-climbing": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Chaukhi+Massif+Juta+Georgia",
    maxAltitudeM: 3842,
    points: [
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D1" },
      { label: { en: "Juta Village", ka: "სოფ. ჯუთა" }, altitudeM: 2200, day: "D1" },
      { label: { en: "Chaukhi Lake Camp", ka: "ჭაუხის ბანაკი" }, altitudeM: 2600, day: "D1" },
      { label: { en: "Asatiani Peak", ka: "ასათიანის წვეტი" }, altitudeM: 3842, day: "D2" },
      { label: { en: "Juta / Tbilisi", ka: "ჯუთა / თბილისი" }, altitudeM: 450, day: "D3" },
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
  "muradi-wild-cave-speleology-tour": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Nakerala+Pass+Racha+Georgia",
    maxAltitudeM: 1400,
    points: [
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150 },
      { label: { en: "Nakerala Pass", ka: "ნაქერალა" }, altitudeM: 1218 },
      { label: { en: "Muradi Cave", ka: "მურადის მღვიმე" }, altitudeM: 1400 },
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150 },
    ],
  },
  "melouri-wild-cave-speleology-tour": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Melouri+Cave+Tskaltubo+Georgia",
    distanceLabel: { en: "2.7 km cave route", ka: "2.7 კმ მღვიმის მარშრუტი" },
    maxAltitudeM: 410,
    points: [
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150 },
      { label: { en: "Kvilishori", ka: "ქვილიშორი" }, altitudeM: 350 },
      { label: { en: "Melouri Cave", ka: "მელოურის მღვიმე" }, altitudeM: 410 },
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150 },
    ],
  },
  "shurubumu-wild-cave-colchis-forest-tour": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Shurubumu+Cave+Mukhuri+Georgia",
    maxAltitudeM: 410,
    points: [
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150 },
      { label: { en: "Mukhuri", ka: "მუხური" }, altitudeM: 260 },
      { label: { en: "Colchis Trail", ka: "კოლხური ტყე" }, altitudeM: 360 },
      { label: { en: "Shurubumu Cave", ka: "შურუბუმუ" }, altitudeM: 410 },
      { label: { en: "Mukhuri", ka: "მუხური" }, altitudeM: 260 },
    ],
  },
  "akhalchala-tsekuri": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Akhalchala+Lechkhumi+Georgia",
    distanceLabel: { en: "14 km summit hike", ka: "14 კმ მწვერვალის ლაშქრობა" },
    maxAltitudeM: 3173,
    points: [
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150, day: "D1" },
      { label: { en: "Akhalchala", ka: "ახალჭალა" }, altitudeM: 1890, day: "D1" },
      { label: { en: "Mineral Springs", ka: "მჟავე წყლები" }, altitudeM: 1890, day: "D2" },
      { label: { en: "Mt. Tsekuri", ka: "მწვ. ცეკური" }, altitudeM: 3173, day: "D3" },
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150, day: "D4" },
    ],
  },
  "authentic-racha-village-life-in-ghebi": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Ghebi+Upper+Racha+Georgia",
    maxAltitudeM: 1850,
    points: [
      { label: { en: "Ambrolauri", ka: "ამბროლაური" }, altitudeM: 550, day: "D1" },
      { label: { en: "Ghebi Village", ka: "სოფელი ღები" }, altitudeM: 1350, day: "D2" },
      { label: { en: "Alpine Pastures", ka: "ალპური საძოვრები" }, altitudeM: 1850, day: "D4" },
      { label: { en: "Upper Rioni", ka: "ზემო რიონი" }, altitudeM: 1520, day: "D6" },
      { label: { en: "Ambrolauri", ka: "ამბროლაური" }, altitudeM: 550, day: "D7" },
    ],
  },
  "overland-guria-to-upper-adjara": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Bakhmaro+Khulo+Georgia",
    maxAltitudeM: 2025,
    points: [
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150, day: "D1" },
      { label: { en: "Bakhmaro", ka: "ბახმარო" }, altitudeM: 1928, day: "D1" },
      { label: { en: "Goderdzi Pass", ka: "გოდერძი" }, altitudeM: 2025, day: "D1" },
      { label: { en: "Khulo / Tago", ka: "ხულო / თაგო" }, altitudeM: 920, day: "D2" },
      { label: { en: "Return", ka: "დაბრუნება" }, altitudeM: 150, day: "D2" },
    ],
  },
  "vashlovani-2-day-4x4-semi-desert-tour": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Vashlovani+National+Park+Georgia",
    maxAltitudeM: 800,
    points: [
      { label: { en: "Dedoplistskaro", ka: "დედოფლისწყარო" }, altitudeM: 800, day: "D1" },
      { label: { en: "Pantishara", ka: "პანტიშარა" }, altitudeM: 420, day: "D1" },
      { label: { en: "Usakhelo View", ka: "უსახელო" }, altitudeM: 520, day: "D2" },
      { label: { en: "Mijniskure", ka: "მიჯნისყურე" }, altitudeM: 140, day: "D2" },
      { label: { en: "Dedoplistskaro", ka: "დედოფლისწყარო" }, altitudeM: 800, day: "D2" },
    ],
  },
  "snowshoeing-hike-in-kazbegi": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Stepantsminda+Gergeti+Trinity+Georgia",
    distanceLabel: { en: "10 km snowshoeing", ka: "10 კმ თოვლის ფეხსაცმელებით" },
    maxAltitudeM: 2379,
    points: [
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D1" },
      { label: { en: "Jvari Pass", ka: "ჯვრის უღელტეხილი" }, altitudeM: 2379, day: "D1" },
      { label: { en: "Stepantsminda", ka: "სტეფანწმინდა" }, altitudeM: 1750, day: "D1" },
      { label: { en: "Gergeti Ridge", ka: "გერგეტის ქედი" }, altitudeM: 2350, day: "D2" },
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D2" },
    ],
  },
  "one-day-ski-tour-in-gudauri": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Gudauri+Ski+Resort+Georgia",
    maxAltitudeM: 2950,
    points: [
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450 },
      { label: { en: "Ananuri", ka: "ანანური" }, altitudeM: 860 },
      { label: { en: "Gudauri Base", ka: "გუდაური" }, altitudeM: 2200 },
      { label: { en: "Ski Ridge", ka: "სკიტურის ქედი" }, altitudeM: 2950 },
      { label: { en: "Gudauri Base", ka: "გუდაური" }, altitudeM: 2200 },
    ],
  },
  "9-day-ski-tour-in-svaneti": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Mestia+Tetnuldi+Svaneti+Georgia",
    maxAltitudeM: 3300,
    points: [
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500, day: "D1" },
      { label: { en: "Mt. Detsil", ka: "მთა დეცილი" }, altitudeM: 2500, day: "D2" },
      { label: { en: "Guli Pass", ka: "გულის უღელტეხილი" }, altitudeM: 2950, day: "D3" },
      { label: { en: "Tetnuldi Zone", ka: "თეთნულდი" }, altitudeM: 3300, day: "D5" },
      { label: { en: "Ushguli Valley", ka: "უშგული" }, altitudeM: 2400, day: "D7" },
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500, day: "D9" },
    ],
  },
  "7-day-ski-tour-in-svaneti-ultimate-freeride-backcountry-adventure": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Tetnuldi+Mestia+Svaneti+Georgia",
    maxAltitudeM: 3800,
    points: [
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500, day: "D1" },
      { label: { en: "Tetnuldi Lift", ka: "თეთნულდი" }, altitudeM: 3100, day: "D2" },
      { label: { en: "Laila Area", ka: "ლაილას ქედი" }, altitudeM: 3400, day: "D3" },
      { label: { en: "High Peak", ka: "მაღალი ქედი" }, altitudeM: 3800, day: "D5" },
      { label: { en: "Adishi / Zhabeshi", ka: "ადიში / ჟაბეში" }, altitudeM: 2040, day: "D6" },
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500, day: "D8" },
    ],
  },
  "5-day-svaneti-cultural-hiking-tour-explore-georgias-mountain-heritage": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Mestia+Ushguli+Becho+Georgia",
    maxAltitudeM: 2100,
    points: [
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500, day: "D1" },
      { label: { en: "Shdugra Falls", ka: "შდუგრა" }, altitudeM: 2050, day: "D2" },
      { label: { en: "Ushguli", ka: "უშგული" }, altitudeM: 2100, day: "D3" },
      { label: { en: "Chalaadi", ka: "ჭალაადი" }, altitudeM: 1920, day: "D4" },
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500, day: "D5" },
    ],
  },
  "tusheti-4-day-overland-adventure": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Abano+Pass+Omalo+Tusheti+Georgia",
    distanceLabel: { en: "450 km round-trip", ka: "450 კმ (ორივე მიმართულება)" },
    maxAltitudeM: 2826,
    points: [
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D1" },
      { label: { en: "Gombori Pass", ka: "გომბორი" }, altitudeM: 1620, day: "D1" },
      { label: { en: "Abano Pass", ka: "აბანოს უღელტეხილი" }, altitudeM: 2826, day: "D1" },
      { label: { en: "Omalo / Keselo", ka: "ომალო / კესელო" }, altitudeM: 2080, day: "D2" },
      { label: { en: "Bochorna / Dartlo", ka: "ბოჭორნა / დართლო" }, altitudeM: 2345, day: "D3" },
      { label: { en: "Abano Pass", ka: "აბანოს უღელტეხილი" }, altitudeM: 2826, day: "D4" },
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D4" },
    ],
  },
  "tbilisi-kakheti": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sighnaghi+Telavi+Kakheti+Georgia",
    maxAltitudeM: 790,
    points: [
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D1" },
      { label: { en: "Mtskheta / Jvari", ka: "მცხეთა / ჯვარი" }, altitudeM: 650, day: "D2" },
      { label: { en: "Sighnaghi", ka: "სიღნაღი" }, altitudeM: 790, day: "D3" },
      { label: { en: "Telavi", ka: "თელავი" }, altitudeM: 550, day: "D3" },
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D4" },
    ],
  },
  "kutaisi-bakuriani-batumi": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Bakuriani+Borjomi+Batumi+Georgia",
    maxAltitudeM: 1700,
    points: [
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150, day: "D1" },
      { label: { en: "Bakuriani", ka: "ბაკურიანი" }, altitudeM: 1700, day: "D2" },
      { label: { en: "Borjomi / Rabati", ka: "ბორჯომი / რაბათი" }, altitudeM: 900, day: "D4" },
      { label: { en: "Batumi", ka: "ბათუმი" }, altitudeM: 10, day: "D6" },
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150, day: "D7" },
    ],
  },
  "kutaisi-martvili-batumi": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Martvili+Canyon+Prometheus+Cave+Georgia",
    maxAltitudeM: 230,
    points: [
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150, day: "D1" },
      { label: { en: "Prometheus Cave", ka: "პრომეთეს მღვიმე" }, altitudeM: 180, day: "D1" },
      { label: { en: "Martvili Canyon", ka: "მარტვილი" }, altitudeM: 230, day: "D1" },
      { label: { en: "Batumi", ka: "ბათუმი" }, altitudeM: 10, day: "D2" },
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150, day: "D3" },
    ],
  },
  "tbilisi-kazbegi": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Stepantsminda+Gergeti+Trinity+Georgia",
    maxAltitudeM: 2379,
    points: [
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D1" },
      { label: { en: "Mtskheta", ka: "მცხეთა" }, altitudeM: 650, day: "D2" },
      { label: { en: "Jvari Pass", ka: "ჯვრის უღელტეხილი" }, altitudeM: 2379, day: "D3" },
      { label: { en: "Gergeti Trinity", ka: "გერგეტის სამება" }, altitudeM: 2170, day: "D4" },
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D5" },
    ],
  },
  "tbilisi-kazbegi-borjomi-bakuriani": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kazbegi+Borjomi+Bakuriani+Georgia",
    maxAltitudeM: 2379,
    points: [
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D1" },
      { label: { en: "Jvari Pass", ka: "ჯვრის უღელტეხილი" }, altitudeM: 2379, day: "D3" },
      { label: { en: "Gergeti Trinity", ka: "გერგეტის სამება" }, altitudeM: 2170, day: "D4" },
      { label: { en: "Borjomi", ka: "ბორჯომი" }, altitudeM: 820, day: "D5" },
      { label: { en: "Bakuriani", ka: "ბაკურიანი" }, altitudeM: 1700, day: "D6" },
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D7" },
    ],
  },
  "batumi-mestia": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Batumi+Mestia+Ushguli+Georgia",
    maxAltitudeM: 2100,
    points: [
      { label: { en: "Batumi", ka: "ბათუმი" }, altitudeM: 10, day: "D1" },
      { label: { en: "Makhuntseti", ka: "მახუნცეთი" }, altitudeM: 335, day: "D2" },
      { label: { en: "Enguri Dam", ka: "ენგურჰესი" }, altitudeM: 510, day: "D3" },
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500, day: "D4" },
      { label: { en: "Ushguli", ka: "უშგული" }, altitudeM: 2100, day: "D5" },
      { label: { en: "Batumi", ka: "ბათუმი" }, altitudeM: 10, day: "D7" },
    ],
  },
  "batumi-borjomi-bakuriani": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Batumi+Borjomi+Bakuriani+Georgia",
    maxAltitudeM: 1700,
    points: [
      { label: { en: "Batumi", ka: "ბათუმი" }, altitudeM: 10, day: "D1" },
      { label: { en: "Martvili Canyon", ka: "მარტვილი" }, altitudeM: 230, day: "D3" },
      { label: { en: "Borjomi", ka: "ბორჯომი" }, altitudeM: 820, day: "D4" },
      { label: { en: "Bakuriani", ka: "ბაკურიანი" }, altitudeM: 1700, day: "D5" },
      { label: { en: "Batumi", ka: "ბათუმი" }, altitudeM: 10, day: "D7" },
    ],
  },
  "batumi-svaneti": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Mestia+Ushguli+Svaneti+Georgia",
    maxAltitudeM: 2100,
    points: [
      { label: { en: "Batumi", ka: "ბათუმი" }, altitudeM: 10, day: "D1" },
      { label: { en: "Enguri Dam", ka: "ენგურჰესი" }, altitudeM: 510, day: "D1" },
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500, day: "D2" },
      { label: { en: "Ushguli", ka: "უშგული" }, altitudeM: 2100, day: "D3" },
      { label: { en: "Batumi", ka: "ბათუმი" }, altitudeM: 10, day: "D5" },
    ],
  },
  "10-day-georgia-tour": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Tbilisi+Kazbegi+Borjomi+Batumi+Georgia",
    maxAltitudeM: 2379,
    points: [
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D1" },
      { label: { en: "Sighnaghi", ka: "სიღნაღი" }, altitudeM: 790, day: "D3" },
      { label: { en: "Jvari Pass", ka: "ჯვრის უღელტეხილი" }, altitudeM: 2379, day: "D5" },
      { label: { en: "Bakuriani", ka: "ბაკურიანი" }, altitudeM: 1700, day: "D7" },
      { label: { en: "Martvili", ka: "მარტვილი" }, altitudeM: 230, day: "D8" },
      { label: { en: "Batumi", ka: "ბათუმი" }, altitudeM: 10, day: "D9" },
    ],
  },
  "winter-activities-in-georgia": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Mestia+Tetnuldi+Racha+Georgia",
    maxAltitudeM: 3100,
    points: [
      { label: { en: "Mestia", ka: "მესტია" }, altitudeM: 1500, day: "D1" },
      { label: { en: "Hatsvali", ka: "ჰაწვალი" }, altitudeM: 2340, day: "D2" },
      { label: { en: "Tetnuldi", ka: "თეთნულდი" }, altitudeM: 3100, day: "D3" },
      { label: { en: "Ushguli", ka: "უშგული" }, altitudeM: 2100, day: "D4" },
      { label: { en: "Rioni Rafting", ka: "რიონის რაფტინგი" }, altitudeM: 450, day: "D6" },
      { label: { en: "Tkhopra Canyon", ka: "თხოფრის კანიონი" }, altitudeM: 650, day: "D7" },
    ],
  },
  "rafting-in-kutaisi-city": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Rioni+River+Kutaisi+Georgia",
    distanceLabel: { en: "5 km river descent", ka: "5 კმ სპლავი მდინარეზე" },
    maxAltitudeM: 165,
    points: [
      { label: { en: "Rioni Put-in", ka: "სტარტი (რიონი)" }, altitudeM: 165 },
      { label: { en: "Gorge Rapids", ka: "ხეობის ჩქერები" }, altitudeM: 145 },
      { label: { en: "Old Town", ka: "ძველი ქალაქი" }, altitudeM: 130 },
      { label: { en: "Finish", ka: "ფინიში" }, altitudeM: 115 },
    ],
  },
  "rafting-in-racha-lechkhumi": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Chrebalo+Rioni+River+Racha+Georgia",
    distanceLabel: { en: "16-25 km river descent", ka: "16-25 კმ სპლავი მდინარეზე" },
    maxAltitudeM: 540,
    points: [
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150 },
      { label: { en: "Chrebalo Start", ka: "ჭრებალო (სტარტი)" }, altitudeM: 540 },
      { label: { en: "Rioni Rapids", ka: "რიონის ჩქერები" }, altitudeM: 440 },
      { label: { en: "Tvishi Finish", ka: "ტვიში (ფინიში)" }, altitudeM: 350 },
    ],
  },
  "canyoning-dzmuisi-canyon": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Dzmuisi+Canyon+Imereti+Georgia",
    maxAltitudeM: 880,
    points: [
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150 },
      { label: { en: "Dzmuisi Village", ka: "ძმუისი" }, altitudeM: 580 },
      { label: { en: "Canyon Entry", ka: "კანიონის სათავე" }, altitudeM: 880 },
      { label: { en: "Canyon Exit", ka: "კანიონის ფინიში" }, altitudeM: 520 },
    ],
  },
  "canyoning-shkhmeri-canyon": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Shkhmeri+Racha+Georgia",
    maxAltitudeM: 1700,
    points: [
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150 },
      { label: { en: "Shaori Lake", ka: "შაორის ტბა" }, altitudeM: 1130 },
      { label: { en: "Shkhmeri Entry", ka: "შქმერის სათავე" }, altitudeM: 1700 },
      { label: { en: "Cave & Exit", ka: "მღვიმე / ფინიში" }, altitudeM: 1420 },
    ],
  },
  "canyoning-lekhidari-canyon": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Lekhidari+Imereti+Georgia",
    maxAltitudeM: 560,
    points: [
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150 },
      { label: { en: "Trailhead", ka: "საწყისი" }, altitudeM: 420 },
      { label: { en: "Canyon Entry", ka: "კანიონის სათავე" }, altitudeM: 560 },
      { label: { en: "Canyon Exit", ka: "კანიონის ფინიში" }, altitudeM: 380 },
    ],
  },
  "9-day-georgia-4x4-off-road-tour": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Abano+Pass+Tusheti+Kazbegi+Georgia",
    maxAltitudeM: 2826,
    points: [
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D1" },
      { label: { en: "Abano Pass", ka: "აბანოს უღელტეხილი" }, altitudeM: 2826, day: "D2" },
      { label: { en: "Omalo / Dartlo", ka: "ომალო / დართლო" }, altitudeM: 2080, day: "D3" },
      { label: { en: "Kakheti", ka: "კახეთი" }, altitudeM: 550, day: "D5" },
      { label: { en: "Jvari Pass", ka: "ჯვრის უღელტეხილი" }, altitudeM: 2379, day: "D6" },
      { label: { en: "Gergeti", ka: "გერგეტი" }, altitudeM: 2170, day: "D7" },
      { label: { en: "Tbilisi", ka: "თბილისი" }, altitudeM: 450, day: "D9" },
    ],
  },
  "snowshoeing-bakhmaro-sunset-hill": {
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Bakhmaro+Sunset+Hill+Guria+Georgia",
    distanceLabel: { en: "8-10 km snowshoeing", ka: "8-10 კმ თოვლის ფეხსაცმელებით" },
    maxAltitudeM: 2148,
    points: [
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150, day: "D1" },
      { label: { en: "Chkhakoura", ka: "ჩხაკაურა" }, altitudeM: 910, day: "D1" },
      { label: { en: "Bakhmaro", ka: "ბახმარო" }, altitudeM: 1928, day: "D1" },
      { label: { en: "Sunset Hill", ka: "მზის ჩასვლის გორა" }, altitudeM: 2148, day: "D1" },
      { label: { en: "Kutaisi", ka: "ქუთაისი" }, altitudeM: 150, day: "D2" },
    ],
  },
};

export const getRouteProfile = (slug: string): RouteProfile | null =>
  routeProfiles[slug] ?? null;
