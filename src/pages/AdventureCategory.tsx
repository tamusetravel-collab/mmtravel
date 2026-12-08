import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Calculator,
  ChevronRight,
  Compass,
  Flashlight,
  Grape,
  MessageCircle,
  Mountain,
  ShieldCheck,
  Truck,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { adventureCategories, getCategory } from "@/data/adventures";
import { filterRegions, getToursByCategory, getTourMeta } from "@/data/tourMeta";
import { siteConfig } from "@/data/tours";
import { TourImage } from "@/components/TourImage";
import { TourCard } from "@/components/TourCard";
import { Seo, SITE_URL } from "@/components/Seo";
import { TourFilters, applyFilters, emptyFilters, type FilterState } from "@/components/TourFilters";
import NotFound from "@/pages/NotFound";

type SortKey = "featured" | "price-asc" | "price-desc" | "duration";

type TrustItem = { icon: LucideIcon; title: { en: string; ka: string }; sub: { en: string; ka: string } };

const categoryTrustStrips: Record<string, TrustItem[]> = {
  trekking: [
    { icon: ShieldCheck, title: { en: "GMGA Certified Guides", ka: "GMGA სერტიფიცირებული გიდები" }, sub: { en: "Local Caucasus experts since 2009", ka: "ადგილობრივი გამოცდილი გიდები 2009 წლიდან" } },
    { icon: Mountain, title: { en: "Verified Trail Telemetry", ka: "ზუსტი მარშრუტის მონაცემები" }, sub: { en: "Real km, elevation & pass altitudes", ka: "კილომეტრაჟი, სიმაღლე და სირთულის შკალა" } },
    { icon: Calculator, title: { en: "Live ₾ / $ / € Calculator", ka: "ფასის კალკულატორი ₾ / $ / €" }, sub: { en: "Instant private & group pricing", ka: "მყისიერი ფასი ჯგუფისა და ოფციების მიხედვით" } },
    { icon: Compass, title: { en: "Guided or Self-Guided", ka: "გიდით ან გიდის გარეშე" }, sub: { en: "Tailor horses, transfers & gear", ka: "მოირგეთ ცხენი, ტრანსფერი და აღჭურვილობა" } },
  ],
  "ski-tour": [
    { icon: ShieldCheck, title: { en: "IFMGA Ski Guides", ka: "IFMGA სქი-გიდები" }, sub: { en: "Strict 1:4 avalanche safety ratio", ka: "უსაფრთხოების სტანდარტი: მაქს. 1:4" } },
    { icon: Mountain, title: { en: "3,000 m+ Caucasus Powder", ka: "3,000 მ+ კავკასიონის ფაუდერი" }, sub: { en: "Gudauri, Tetnuldi, Laila & Ushguli", ka: "გუდაური, თეთნულდი, ლაილა და უშგული" } },
    { icon: Calculator, title: { en: "Live ₾ / $ / € Calculator", ka: "ფასის კალკულატორი ₾ / $ / €" }, sub: { en: "Add ski sets, avy kit & transfers", ka: "დაამატეთ აღჭურვილობა, ბიპერი და სქი-პასი" } },
    { icon: Truck, title: { en: "Winter 4x4 Shuttles", ka: "ზამთრის 4x4 ტრანსპორტი" }, sub: { en: "Dedicated mountain logistics", ka: "სრული სამთო ზამთრის ლოგისტიკა" } },
  ],
  "mountain-expeditions": [
    { icon: ShieldCheck, title: { en: "IFMGA Mountain Guides", ka: "IFMGA სამთო გიდები" }, sub: { en: "Strict 1:3 glacier rope ratio", ka: "მყინვარზე უსაფრთხოების წესი: მაქს. 1:3" } },
    { icon: Mountain, title: { en: "5,054 m Alpine Summits", ka: "5,054 მ მყინვარული ასვლები" }, sub: { en: "Altihut (3,014 m) & Bethlemi Hut (3,653 m)", ka: "ალტიჰათი (3,014 მ) და მეტეო (3,653 მ)" } },
    { icon: Compass, title: { en: "Glacier & Rope Training", ka: "მყინვარისა და თოკის ტრენინგი" }, sub: { en: "Crampons, ice axe & acclimatization", ka: "წრიაპები, წერაყინი და აკლიმატიზაცია" } },
    { icon: Calculator, title: { en: "Live ₾ / $ / € Calculator", ka: "ფასის კალკულატორი ₾ / $ / €" }, sub: { en: "Hut tier, porter horses & gear rental", ka: "თავშესაფარი, ცხენები და აღჭურვილობა" } },
  ],
  "overland-tours": [
    { icon: Truck, title: { en: "Delica & Premium 4x4 Fleet", ka: "Delica და პრემიუმ 4x4 მანქანები" }, sub: { en: "Auto vehicle scaling by group size", ka: "მანქანების ავტომატური გათვლა ჯგუფზე" } },
    { icon: ShieldCheck, title: { en: "GMGA Overland Driver-Guides", ka: "GMGA ოვერლენდ მძღოლი-გიდები" }, sub: { en: "Abano Pass, Vashlovani & Lechkhumi pros", ka: "აბანოს, ვაშლოვნისა და ლეჩხუმის ექსპერტები" } },
    { icon: Calculator, title: { en: "Live ₾ / $ / € Calculator", ka: "ფასის კალკულატორი ₾ / $ / €" }, sub: { en: "Tent vs cottage, city pickup & meals", ka: "კარავი vs კოტეჯი, ქალაქი და კვება" } },
    { icon: Compass, title: { en: "Flexible Team Options", ka: "მოქნილი გუნდის არჩევა" }, sub: { en: "Driver-guide, driver-only or extra guide", ka: "მძღოლი-გიდი, მხოლოდ მძღოლი ან დამატ. გიდი" } },
  ],
  canyoning: [
    { icon: ShieldCheck, title: { en: "Certified Canyoning Guides", ka: "სერტიფიცირებული კანიონინგ გიდები" }, sub: { en: "Full belay control on every rappel", ka: "სრული დაზღვევა ყოველ ჩანჩქერზე" } },
    { icon: Waves, title: { en: "5 mm Neoprene & Pro Gear", ka: "5 მმ ნეოპრენი და პროფ. ეკიპირება" }, sub: { en: "Wetsuits, harnesses, helmets & headlamps", ka: "კოსტიუმები, ქამრები, ჩაფხუტები და ფანრები" } },
    { icon: Mountain, title: { en: "Easy to Extreme Routes", ka: "მარტივიდან ექსტრემალურამდე" }, sub: { en: "Lekhidari, Shkhmeri Cave & Dzmuisi", ka: "ლეხიდარი, შქმერის მღვიმე და ძმუისი" } },
    { icon: Compass, title: { en: "Private Group Departures", ka: "ინდივიდუალური ჯგუფები" }, sub: { en: "Direct from Kutaisi with photo options", ka: "ქუთაისიდან ფოტო პაკეტის არჩევით" } },
  ],
  rafting: [
    { icon: ShieldCheck, title: { en: "IRF Certified Instructors", ka: "IRF სერტიფიცირებული ინსტრუქტორები" }, sub: { en: "International river safety standards", ka: "საერთაშორისო მდინარის უსაფრთხოება" } },
    { icon: Waves, title: { en: "Full Neoprene Equipment", ka: "სრული ნეოპრენის ეკიპირება" }, sub: { en: "Wetsuit, boots, helmet & waterproof bag", ka: "კოსტიუმი, ჩექმა, ჩაფხუტი, ჟილეტი" } },
    { icon: Compass, title: { en: "No Experience Required", ka: "გამოცდილება არ არის საჭირო" }, sub: { en: "Urban Kutaisi, Racha Canyon & Winter", ka: "ქუთაისი, ტვიშის კანიონი და ზამთრის ტური" } },
    { icon: Truck, title: { en: "Kutaisi Transfers Included", ka: "ქუთაისიდან ტრანსფერი შედის" }, sub: { en: "Optional riverside BBQ picnic", ka: "სურვილისამებრ მწვადის პიკნიკი" } },
  ],
  speleology: [
    { icon: Flashlight, title: { en: "Wild Karst Caves", ka: "ველური კარსტული მღვიმეები" }, sub: { en: "Imereti, Racha & Samegrelo underground systems", ka: "იმერეთის, რაჭისა და სამეგრელოს მღვიმეები" } },
    { icon: ShieldCheck, title: { en: "Safety & Rope Systems", ka: "უსაფრთხოება და თოკის სისტემები" }, sub: { en: "Helmets, headlamps & vertical caving gear", ka: "ჩაფხუტები, ფანრები და სპელეო ეკიპირება" } },
    { icon: Compass, title: { en: "Small-Group Exploration", ka: "მცირე ჯგუფების ექსპედიციები" }, sub: { en: "Non-tourist subterranean routes", ka: "არატურისტული მიწისქვეშა მარშრუტები" } },
    { icon: Truck, title: { en: "Kutaisi Base Access", ka: "ქუთაისის ბაზიდან გასვლა" }, sub: { en: "Melouri, Muradi & Shurubumu caves", ka: "მელოურის, მურადის და შურუბუმუს მღვიმეები" } },
  ],
  "cultural-wine-tours": [
    { icon: Grape, title: { en: "8,000 Years of Wine & UNESCO", ka: "8000-წლიანი ღვინო და იუნესკო" }, sub: { en: "Tbilisi, Kakheti, Kazbegi, Svaneti & Batumi", ka: "თბილისი, კახეთი, ყაზბეგი, სვანეთი, ბათუმი" } },
    { icon: Calculator, title: { en: "3★ / 4★ / 5★ Hotel Switcher", ka: "3★ / 4★ / 5★ სასტუმროს არჩევა" }, sub: { en: "Or book transport & guide only", ka: "ან მხოლოდ ტრანსპორტი და გიდი" } },
    { icon: ShieldCheck, title: { en: "Licensed Cultural Guides", ka: "ლიცენზირებული გიდები" }, sub: { en: "Private English-speaking local experts", ka: "კერძო ინგლისურენოვანი გიდები" } },
    { icon: Truck, title: { en: "A/C Fleet + Local 4WD", ka: "კომფორტული ტრანსპორტი + 4WD" }, sub: { en: "Sedan, minivan, Sprinter & mountain 4WD", ka: "სედანი, მინივენი, სპრინტერი და 4WD" } },
  ],
};

const AdventureCategory = () => {
  const { category: slug } = useParams();
  const [searchParams] = useSearchParams();
  const { t, lang } = useLang();
  const category = getCategory(slug);
  const [sort, setSort] = useState<SortKey>("featured");
  const [filters, setFilters] = useState<FilterState>(() => {
    const region = searchParams.get("region");
    return {
      ...emptyFilters,
      regions: region && filterRegions.includes(region) ? [region] : [],
    };
  });

  useEffect(() => {
    const region = searchParams.get("region");
    setFilters({
      ...emptyFilters,
      regions: region && filterRegions.includes(region) ? [region] : [],
    });
  }, [slug, searchParams]);

  const baseTours = useMemo(() => (category ? getToursByCategory(category.slug) : []), [category]);

  const list = useMemo(() => {
    const out = applyFilters(baseTours, filters);
    const sorted = [...out];
    if (sort === "price-asc") sorted.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (sort === "price-desc") sorted.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (sort === "duration") sorted.sort((a, b) => (getTourMeta(a.slug).days ?? 0) - (getTourMeta(b.slug).days ?? 0));
    return sorted;
  }, [baseTours, filters, sort]);

  if (!category) return <NotFound />;
  const Icon = category.icon;
  const title = t(category.title);
  const description = t(category.description);

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    itemListElement: baseTours.slice(0, 20).map((tr, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/tours/${tr.slug}`,
      name: tr.title,
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Adventures", item: `${SITE_URL}/adventures` },
      { "@type": "ListItem", position: 3, name: title, item: `${SITE_URL}/adventures/${category.slug}` },
    ],
  };

  return (
    <div className="pb-14">
      <Seo
        title={`${title} ${lang === "ka" ? "საქართველოში" : "in Georgia"} | MM Travel`}
        description={description.slice(0, 155)}
        image={category.image}
        path={`/adventures/${category.slug}`}
        locale={lang === "ka" ? "ka_GE" : "en_US"}
        jsonLd={[itemList, breadcrumb]}
      />

      {/* Compact Banner so real tours appear fast on mobile */}
      <section className="relative min-h-[30vh] md:min-h-[42vh] flex items-end overflow-hidden">
        <TourImage
          src={category.image}
          alt={title}
          fetchPriority="high"
          className={`absolute inset-0 w-full h-full object-cover ${
            category.slug === "rafting" || category.slug === "canyoning" ? "rafting-cover-motion" : ""
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/45" />
        <div className="container-luxe relative z-10 pt-24 pb-10 md:pt-32 md:pb-12">
          <nav className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 backdrop-blur-md px-3 py-1 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-white/90 mb-3">
            <Link to="/" className="hover:text-amber-300 transition-colors">
              {t({ en: "Home", ka: "მთავარი" })}
            </Link>
            <ChevronRight size={12} />
            <Link to="/adventures" className="hover:text-amber-300 transition-colors">
              {t({ en: "Adventures", ka: "თავგადასავლები" })}
            </Link>
            <ChevronRight size={12} />
            <span className="text-amber-300 font-semibold">{title}</span>
          </nav>
          <div className="flex items-center gap-3.5">
            <span className="inline-flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-black/50 backdrop-blur-md border border-white/25 text-amber-300 shrink-0">
              <Icon size={20} />
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-tight">{title}</h1>
          </div>
          <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-white/85">{description}</p>
        </div>
      </section>

      {/* Compact Category Trust Strip (2x2 on mobile, 4x1 on desktop) */}
      {categoryTrustStrips[category.slug] && (
        <section className="container-luxe -mt-6 relative z-20">
          <div className="rounded-2xl border border-gold/25 bg-card/95 backdrop-blur-xl shadow-md grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-border/70 overflow-hidden">
            {categoryTrustStrips[category.slug].map((item) => (
              <div key={item.title.en} className="p-3.5 sm:p-4 lg:p-5 flex items-start gap-2.5 sm:gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gold/30 bg-gold/10 text-gold">
                  <item.icon size={15} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs font-semibold text-foreground leading-snug">{t(item.title)}</p>
                  <p className="mt-0.5 hidden sm:block text-[11px] text-muted-foreground leading-snug">{t(item.sub)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Content */}
      {baseTours.length === 0 ? (
        <section className="container-luxe mt-10">
          <div className="mx-auto max-w-2xl rounded-3xl border border-gold/25 bg-card p-8 sm:p-12 text-center shadow-sm">
            <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 text-gold">
              <Icon size={26} />
            </span>
            <p className="eyebrow mt-5">{t({ en: "New category launching soon", ka: "ახალი მიმართულება - მალე დაემატება" })}</p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-foreground">
              {t({
                en: `${category.title.en} routes are coming soon`,
                ka: `${category.title.ka} მალე დაემატება`,
              })}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
              {t({
                en: "We are finalizing our guided karst cave and wild speleology programs in Western Georgia. Looking for a private caving trip sooner? Message our local team directly.",
                ka: "ამჟამად ვამზადებთ დასავლეთ საქართველოს კარსტული მღვიმეებისა და ველური სპელეო ტურების პროგრამებს. ინდივიდუალური გასვლისთვის შეგიძლიათ ახლავე მოგვწეროთ.",
              })}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center gap-2"
              >
                <MessageCircle size={15} />
                {t({ en: "Ask on WhatsApp", ka: "მოგვწერეთ WhatsApp-ზე" })}
              </a>
              <Link to="/book" className="btn-ghost-gold inline-flex items-center gap-2">
                {t({ en: "Request Custom Trip", ka: "ინდივიდუალური მოთხოვნა" })} <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-2.5">
            {adventureCategories
              .filter((c) => c.slug !== category.slug)
              .map((c) => (
                <Link
                  key={c.slug}
                  to={`/adventures/${c.slug}`}
                  className="px-4 py-2 text-[11px] uppercase tracking-[0.18em] rounded-full border border-border text-muted-foreground hover:border-gold/60 hover:text-gold transition-all"
                >
                  {t(c.title)}
                </Link>
              ))}
          </div>
        </section>
      ) : (
        <section className="container-luxe mt-8 grid lg:grid-cols-[280px_1fr] gap-6 lg:gap-8">
          <TourFilters filters={filters} onChange={setFilters} hideActivity resultCount={list.length} />

          <div>
            <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-md shadow-xs p-3.5 sm:p-4 flex items-center justify-between gap-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {list.length} / {baseTours.length}{" "}
                {t({ en: baseTours.length === 1 ? "tour" : "tours", ka: "ტური" })}
              </p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-full border border-border bg-background px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-foreground focus:outline-none focus:border-gold"
                aria-label={t({ en: "Sort", ka: "სორტირება" })}
              >
                <option value="featured">{t({ en: "Featured", ka: "რჩეული" })}</option>
                <option value="price-asc">{t({ en: "Price: low to high", ka: "ფასი: ზრდადობით" })}</option>
                <option value="price-desc">{t({ en: "Price: high to low", ka: "ფასი: კლებადობით" })}</option>
                <option value="duration">{t({ en: "Duration", ka: "ხანგრძლივობა" })}</option>
              </select>
            </div>

            {list.length > 0 ? (
              <div className="mt-5 grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {list.map((tour) => (
                  <TourCard key={tour.slug} tour={tour} className="rounded-2xl" />
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-border bg-card/60 p-10 text-center">
                <Icon size={28} className="mx-auto text-gold/70" />
                <p className="mt-4 font-serif text-xl text-foreground">
                  {t({ en: "No tours match these filters", ka: "ამ ფილტრებით ტური ვერ მოიძებნა" })}
                </p>
                <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
                  {t({
                    en: "Clear your filters to see all available routes or message us for a tailor-made option.",
                    ka: "გაასუფთავეთ ფილტრები ან მოგვწერეთ ინდივიდუალური მარშრუტისთვის.",
                  })}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFilters({ ...emptyFilters })}
                    className="btn-gold !py-2.5 !px-5 !text-[10px]"
                  >
                    {t({ en: "Clear filters", ka: "ფილტრების გასუფთავება" })}
                  </button>
                  <Link to="/contact" className="btn-ghost-gold !py-2.5 !px-5 !text-[10px]">
                    {t({ en: "Contact us", ka: "დაგვიკავშირდი" })}
                  </Link>
                </div>
              </div>
            )}

            <div className="mt-12 flex flex-wrap gap-2.5">
              {adventureCategories
                .filter((c) => c.slug !== category.slug)
                .map((c) => (
                  <Link
                    key={c.slug}
                    to={`/adventures/${c.slug}`}
                    className="px-4 py-2 text-[11px] uppercase tracking-[0.18em] rounded-full border border-border text-muted-foreground hover:border-gold/60 hover:text-gold transition-all"
                  >
                    {t(c.title)}
                  </Link>
                ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default AdventureCategory;
