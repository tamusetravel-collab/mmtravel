import { adventureCategories } from "@/data/adventures";
import { getTourMeta, type CategorySlug } from "@/data/tourMeta";
import { tours, type Tour } from "@/data/tours";

export interface RegionPoint {
  key: string;
  name: { en: string; ka: string };
  lat: number;
  lon: number;
}

/** Approximate centre points of the regions we operate in. */
export const regionPoints: RegionPoint[] = [
  { key: "Kazbegi", name: { en: "Kazbegi", ka: "ყაზბეგი" }, lat: 42.658, lon: 44.642 },
  { key: "Gudauri", name: { en: "Gudauri", ka: "გუდაური" }, lat: 42.478, lon: 44.478 },
  { key: "Svaneti", name: { en: "Svaneti", ka: "სვანეთი" }, lat: 43.045, lon: 42.728 },
  { key: "Tusheti", name: { en: "Tusheti", ka: "თუშეთი" }, lat: 42.373, lon: 45.635 },
  { key: "Khevsureti", name: { en: "Khevsureti", ka: "ხევსურეთი" }, lat: 42.577, lon: 44.868 },
  { key: "Racha", name: { en: "Racha", ka: "რაჭა" }, lat: 42.62, lon: 43.68 },
  { key: "Lechkhumi", name: { en: "Lechkhumi", ka: "ლეჩხუმი" }, lat: 42.65, lon: 42.77 },
  { key: "Kakheti", name: { en: "Kakheti", ka: "კახეთი" }, lat: 41.62, lon: 45.92 },
  { key: "Imereti", name: { en: "Imereti", ka: "იმერეთი" }, lat: 42.27, lon: 42.7 },
  { key: "Samegrelo", name: { en: "Samegrelo", ka: "სამეგრელო" }, lat: 42.51, lon: 42.38 },
  { key: "Adjara", name: { en: "Adjara", ka: "აჭარა" }, lat: 41.65, lon: 41.64 },
  {
    key: "Samtskhe-Javakheti",
    name: { en: "Samtskhe-Javakheti", ka: "სამცხე-ჯავახეთი" },
    lat: 41.84,
    lon: 43.39,
  },
  { key: "Tbilisi", name: { en: "Tbilisi", ka: "თბილისი" }, lat: 41.715, lon: 44.827 },
];

export interface MapPin {
  id: string;
  region: RegionPoint;
  category: CategorySlug;
  categoryTitle: { en: string; ka: string };
  lat: number;
  lon: number;
  tours: Tour[];
}

/** Small radial offsets so several category pins in one region stay readable. */
const offset = (index: number, total: number) => {
  if (total <= 1) return { dLat: 0, dLon: 0 };
  const r = 0.17;
  const a = (index / total) * Math.PI * 2 - Math.PI / 2;
  return { dLat: Math.sin(a) * r * 0.72, dLon: Math.cos(a) * r };
};

export const mapPins: MapPin[] = (() => {
  const pins: MapPin[] = [];

  for (const region of regionPoints) {
    const regionTours = tours.filter((t) => getTourMeta(t.slug).regions.includes(region.key));
    if (!regionTours.length) continue;

    const buckets = adventureCategories
      .map((cat) => ({
        cat,
        list: regionTours.filter((t) =>
          getTourMeta(t.slug).categories.includes(cat.slug as CategorySlug),
        ),
      }))
      .filter((b) => b.list.length > 0);

    buckets.forEach((b, i) => {
      const { dLat, dLon } = offset(i, buckets.length);
      pins.push({
        id: `${region.key}-${b.cat.slug}`,
        region,
        category: b.cat.slug as CategorySlug,
        categoryTitle: b.cat.title,
        lat: region.lat + dLat,
        lon: region.lon + dLon,
        tours: b.list,
      });
    });
  }

  return pins;
})();
