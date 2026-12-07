import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Calculator, ChevronRight, Compass, Grape, Mountain, ShieldCheck, Truck, Waves, type LucideIcon } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { adventureCategories, getCategory } from "@/data/adventures";
import { getToursByCategory, getTourMeta } from "@/data/tourMeta";
import { TourImage } from "@/components/TourImage";
import { TourCard } from "@/components/TourCard";
import { Reveal } from "@/components/Reveal";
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
    { icon: ShieldCheck, title: { en: "IFMGA / GMGA Ski Guides", ka: "IFMGA / GMGA სქი-გიდები" }, sub: { en: "Strict 1:4 avalanche safety ratio", ka: "უსაფრთხოების სტანდარტი: მაქს. 1:4" } },
    { icon: Mountain, title: { en: "3,000 m+ Caucasus Powder", ka: "3,000 მ+ კავკასიონის ფაუდერი" }, sub: { en: "Gudauri, Tetnuldi, Laila & Ushguli", ka: "გუდაური, თეთნულდი, ლაილა და უშგული" } },
    { icon: Calculator, title: { en: "Live ₾ / $ / € Calculator", ka: "ფასის კალკულატორი ₾ / $ / €" }, sub: { en: "Add ski sets, avy kit & transfers", ka: "დაამატეთ აღჭურვილობა, ბიპერი და სქი-პასი" } },
    { icon: Truck, title: { en: "Winter 4x4 Shuttles", ka: "ზამთრის 4x4 ტრანსპორტი" }, sub: { en: "Dedicated mountain logistics", ka: "სრული სამთო ზამთრის ლოგისტიკა" } },
  ],
  "mountain-expeditions": [
    { icon: ShieldCheck, title: { en: "IFMGA / GMGA Mountain Guides", ka: "IFMGA / GMGA სამთო გიდები" }, sub: { en: "Strict 1:3 glacier rope ratio", ka: "მყინვარზე უსაფრთხოების წესი: მაქს. 1:3" } },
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
  "cultural-wine-tours": [
    { icon: Grape, title: { en: "8,000 Years of Wine & UNESCO", ka: "8000-წლიანი ღვინო და იუნესკო" }, sub: { en: "Tbilisi, Kakheti, Kazbegi, Svaneti & Batumi", ka: "თბილისი, კახეთი, ყაზბეგი, სვანეთი, ბათუმი" } },
    { icon: Calculator, title: { en: "3★ / 4★ / 5★ Hotel Switcher", ka: "3★ / 4★ / 5★ სასტუმროს არჩევა" }, sub: { en: "Or book transport & guide only", ka: "ან მხოლოდ ტრანსპორტი და გიდი" } },
    { icon: ShieldCheck, title: { en: "Licensed Cultural Guides", ka: "ლიცენზირებული გიდები" }, sub: { en: "Private English-speaking local experts", ka: "კერძო ინგლისურენოვანი გიდები" } },
    { icon: Truck, title: { en: "A/C Fleet + Local 4WD", ka: "კომფორტული ტრანსპორტი + 4WD" }, sub: { en: "Sedan, minivan, Sprinter & mountain 4WD", ka: "სედანი, მინივენი, სპრინტერი და 4WD" } },
  ],
};

const AdventureCategory = () => {
  const { category: slug } = useParams();
  const { t, lang } = useLang();
  const category = getCategory(slug);
  const [sort, setSort] = useState<SortKey>("featured");
  const [filters, setFilters] = useState<FilterState>({ ...emptyFilters });

  const baseTours = useMemo(() => (category ? getToursByCategory(category.slug) : []), [category]);

  const list = useMemo(() => {
    const out = applyFilters(baseTours, filters);
    const sorted = [...out];
    if (sort === "price-asc") sorted.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (sort === "price-desc") sorted.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (sort === "duration") sorted.sort((a, b) => getTourMeta(a.slug).days - getTourMeta(b.slug).days);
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
    <div className="pb-24">
      <Seo
        title={`${title} ${lang === "ka" ? "საქართველოში" : "in Georgia"} | MM Travel`}
        description={description.slice(0, 155)}
        image={category.image}
        path={`/adventures/${category.slug}`}
        locale={lang === "ka" ? "ka_GE" : "en_US"}
        jsonLd={[itemList, breadcrumb]}
      />

      {/* Banner */}
      <section
        className={`relative min-h-[48vh] flex overflow-hidden ${
          category.slug === "trekking" ? "items-start" : "items-end"
        }`}
      >
        <TourImage src={category.image} alt={title} fetchPriority="high" className={`absolute inset-0 w-full h-full object-cover ${category.slug === "rafting" || category.slug === "canyoning" ? "rafting-cover-motion" : ""}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/95 via-foreground/70 to-foreground/35" />
        <div
          className={`container-luxe relative z-10 pt-36 ${
            category.slug === "trekking" ? "pb-28" : "pb-12"
          }`}
        >
          <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-background/70 mb-5">
            <Link to="/" className="hover:text-gold transition-colors">{t({ en: "Home", ka: "მთავარი" })}</Link>
            <ChevronRight size={12} />
            <Link to="/adventures" className="hover:text-gold transition-colors">{t({ en: "Adventures", ka: "თავგადასავლები" })}</Link>
            <ChevronRight size={12} />
            <span className="text-gold">{title}</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-background/20 backdrop-blur-md border border-background/30 text-background">
              <Icon size={22} />
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-background leading-tight">{title}</h1>
          </div>
          <p className="mt-4 max-w-xl text-background/85">{description}</p>
        </div>
      </section>

      {/* Category trust & value strip */}
      {categoryTrustStrips[category.slug] && (
        <section className="container-luxe -mt-8 relative z-20">
          <div className="rounded-2xl border border-gold/25 bg-card/90 backdrop-blur-xl shadow-lg grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border/70 overflow-hidden">
            {categoryTrustStrips[category.slug].map((item) => (
              <div key={item.title.en} className="p-5 flex items-start gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
                  <item.icon size={17} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground leading-snug">{t(item.title)}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground leading-snug">{t(item.sub)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Content */}
      <section className="container-luxe mt-10 grid lg:grid-cols-[280px_1fr] gap-8">
        <TourFilters filters={filters} onChange={setFilters} hideActivity resultCount={list.length} />

        <div>
          <div className="rounded-2xl border border-border bg-card/70 backdrop-blur-md shadow-sm p-4 flex items-center justify-between gap-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {list.length} / {baseTours.length} {t({ en: "tours", ka: "ტური" })}
            </p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-full border border-border bg-background px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground focus:outline-none focus:border-gold"
              aria-label={t({ en: "Sort", ka: "სორტირება" })}
            >
              <option value="featured">{t({ en: "Featured", ka: "რჩეული" })}</option>
              <option value="price-asc">{t({ en: "Price: low to high", ka: "ფასი: ზრდადობით" })}</option>
              <option value="price-desc">{t({ en: "Price: high to low", ka: "ფასი: კლებადობით" })}</option>
              <option value="duration">{t({ en: "Duration", ka: "ხანგრძლივობა" })}</option>
            </select>
          </div>

          {list.length > 0 ? (
            <div className="mt-6 grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {list.map((tour, i) => (
                <Reveal key={tour.slug} delay={i * 50}>
                  <TourCard tour={tour} className="rounded-2xl" />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-6 grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-dashed border-border bg-card/50 p-8 min-h-[320px] flex flex-col items-center justify-center text-center"
                >
                  <Icon size={26} className="text-gold/60" />
                  <p className="mt-4 font-serif text-xl text-foreground">
                    {t({ en: "No tours match these filters", ka: "ამ ფილტრებით ტური ვერ მოიძებნა" })}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground max-w-[240px]">
                    {t({
                      en: "Adjust the filters or contact us for a tailor-made option.",
                      ka: "შეცვალე ფილტრები ან მოგვწერე და ინდივიდუალურ ტურს შემოგთავაზებთ.",
                    })}
                  </p>
                  <Link to="/contact" className="btn-ghost-gold mt-5 !py-2 !px-5 !text-[10px]">
                    {t({ en: "Contact us", ka: "დაგვიკავშირდი" })}
                  </Link>
                </div>
              ))}
            </div>
          )}

          <div className="mt-14 flex flex-wrap gap-3">
            {adventureCategories
              .filter((c) => c.slug !== category.slug)
              .map((c) => (
                <Link
                  key={c.slug}
                  to={`/adventures/${c.slug}`}
                  className="px-4 py-2 text-[11px] uppercase tracking-[0.2em] rounded-full border border-border text-muted-foreground hover:border-gold/60 hover:text-gold transition-all"
                >
                  {t(c.title)}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdventureCategory;
