import { useEffect, useMemo, useState } from "react";
import {
  Compass, Clock, Users, ShieldCheck, Eye, FileCheck, CloudRain, X, Check,
  Award, Leaf, Phone, MessageCircle, ZoomIn, School, Heart,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { Seo } from "@/components/Seo";
import { MeridianHero } from "@/components/MeridianHero";
import route1 from "@/assets/meridian/route_level1.jpg.asset.json";
import route2 from "@/assets/meridian/route_level2.jpg.asset.json";
import route3 from "@/assets/meridian/route_level3.jpg.asset.json";
const routeMaps = { 1: route1.url, 2: route2.url, 3: route3.url } as const;
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { MeridianPackingGame } from "@/components/MeridianPackingGame";
import { meridianSlots as slots, meridianTeamSize } from "@/data/meridian";
import { enUS, ka } from "date-fns/locale";

type L = { en: string; ka: string };
const PRICE = 40;
const WA = "995593435383";

const levels: { id: 1 | 2 | 3; color: string; ring: string; bg: string; tab: L; meta: L; steps: L[] }[] = [
  {
    id: 1, color: "text-meridian-forest", ring: "border-meridian-forest", bg: "bg-meridian-forest",
    tab: { ka: "I დონე • 8-9 წელი (III-IV კლ.)", en: "Level I • Ages 8-9 (Grades 3-4)" },
    meta: { ka: "3 სთ 45 წთ | ~1.1 კმ (500 მ რადიუსი)", en: "3 h 45 min | ~1.1 km (500 m radius)" },
    steps: [
      { ka: "დისციპლინა", en: "Discipline" },
      { ka: "ბუნების გაფრთხილება", en: "Caring for nature" },
      { ka: "კომპასი და რუკა", en: "Compass and map" },
      { ka: "გზამკვლევი (5 პუნქტი)", en: "Wayfinding (5 checkpoints)" },
      { ka: "შესვენება (15 წთ)", en: "Break (15 min)" },
      { ka: "ცოცხალი ჯაჭვი", en: "Living chain" },
      { ka: "ამინდის ლაბორატორია", en: "Weather lab" },
      { ka: "ტყის საიდუმლო", en: "Forest secret" },
    ],
  },
  {
    id: 2, color: "text-meridian-sky", ring: "border-meridian-sky", bg: "bg-meridian-sky",
    tab: { ka: "II დონე • 10-12 წელი (V-VII კლ.)", en: "Level II • Ages 10-12 (Grades 5-7)" },
    meta: { ka: "4 საათი | ~1.5-2 კმ (4 ჯაჭვური სადგური)", en: "4 hours | ~1.5-2 km (4 linked stations)" },
    steps: [
      { ka: "როლები და კომპასის პრაქტიკუმი", en: "Roles and compass practice" },
      { ka: "სადგური 1: მანძილის გამოთვლა ნაბიჯებით", en: "Station 1: measuring distance by steps" },
      { ka: "სადგური 2: კვებითი ჯაჭვი და „დაშლის საათი“", en: "Station 2: food chain and the \"decomposition clock\"" },
      { ka: "შესვენება (15 წთ)", en: "Break (15 min)" },
      { ka: "სადგური 3: ამინდის ანალიზი და მიკროკლიმატი", en: "Station 3: weather analysis and microclimate" },
      { ka: "სადგური 4: პირველადი დახმარება, 112 და Geocaching კაფსულა", en: "Station 4: first aid, 112 and a geocaching capsule" },
      { ka: "ბაზაზე საერთო ყუთის გახსნა", en: "Opening the shared box at base" },
    ],
  },
  {
    id: 3, color: "text-meridian-orange", ring: "border-meridian-orange", bg: "bg-meridian-orange",
    tab: { ka: "III დონე • 13-15 წელი (VIII-IX კლ.)", en: "Level III • Ages 13-15 (Grades 8-9)" },
    meta: { ka: "4 საათი | ~2-2.5 კმ (4 ტოპოგრაფიული სადგური)", en: "4 hours | ~2-2.5 km (4 topographic stations)" },
    steps: [
      { ka: "4 როლი, რუკის მასშტაბი და ჰორიზონტალები", en: "4 roles, map scale and contour lines" },
      { ka: "სადგური 1: მარშრუტის დაგეგმვა (A vs B გზა)", en: "Station 1: route planning (path A vs B)" },
      { ka: "სადგური 2: ეკო-სკაუტინგი", en: "Station 2: eco-scouting" },
      { ka: "შესვენება (15 წთ)", en: "Break (15 min)" },
      { ka: "სადგური 3: ამინდი და რისკების „წითელი ხაზები“", en: "Station 3: weather and risk \"red lines\"" },
      { ka: "სადგური 4: ევაკუაციის წერტილი, 112 და ტყის საიდუმლო", en: "Station 4: evacuation point, 112 and the forest secret" },
      { ka: "ექსპედიციის წარდგენა და სერტიფიკატები", en: "Expedition presentation and certificates" },
    ],
  },
];

const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const STORE = "meridian-demo-bookings";

const Meridian = () => {
  const { t, lang } = useLang();
  const [level, setLevel] = useState<1 | 2 | 3>(1);
  const [zoom, setZoom] = useState(false);

  // booking
  const [who, setWho] = useState<"school" | "parent">("school");
  const [bLevel, setBLevel] = useState<1 | 2 | 3>(1);
  const [date, setDate] = useState<Date | undefined>();
  const [slot, setSlot] = useState<string>("");
  const [name, setName] = useState("");
  const [kids, setKids] = useState(20);
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [booked, setBooked] = useState<Record<string, string[]>>({});
  const [confirm, setConfirm] = useState<string | null>(null);

  useEffect(() => {
    try { setBooked(JSON.parse(localStorage.getItem(STORE) || "{}")); } catch { /* ignore */ }
    Object.values(routeMaps).forEach((url) => { const image = new Image(); image.src = url; });
  }, []);

  const today = useMemo(() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }, []);
  const lastDay = useMemo(() => { const d = new Date(today); d.setDate(d.getDate() + 28); return d; }, [today]);
  const fullDays = useMemo(() => [5, 11, 18].map((n) => { const d = new Date(today); d.setDate(d.getDate() + n); return dayKey(d); }), [today]);
  const isFull = (d: Date) => fullDays.includes(dayKey(d)) || (booked[dayKey(d)]?.length ?? 0) >= 2;
  const isAvailable = (d: Date) => d >= today && d <= lastDay && !isFull(d);

  const cur = levels.find((l) => l.id === level) ?? levels[0];
  const total = kids * PRICE;
  const slotBooked = (id: string) => (date ? booked[dayKey(date)]?.includes(id) : false);
  const canSubmit = date && slot && name.trim().length > 1 && phone.trim().length >= 6;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedSlot = slots.find((s) => s.id === slot);
    if (!date || !selectedSlot) return;
    const ref = `MER-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const k = dayKey(date);
    const next = { ...booked, [k]: [...(booked[k] || []), slot] };
    setBooked(next);
    localStorage.setItem(STORE, JSON.stringify(next));
    const slotText = selectedSlot.l.ka;
    const msg = [
      `🧭 ახალი ჯავშანი - მერიდიანი (${ref})`,
      `📅 თარიღი: ${date.toLocaleDateString("ka-GE")}`,
      `⏰ ${slotText}`,
      `🎯 დონე: ${levels[bLevel - 1].tab.ka}`,
      `👥 ტიპი: ${who === "school" ? "სკოლა / კლასი" : "მშობელი / მცირე ჯგუფი"}`,
      `🙋 სახელი: ${name}`,
      `🧒 ბავშვების რაოდენობა: ${kids}`,
      `💰 სავარაუდო ფასი: ${total} ლარი (ტრანსპორტის გარეშე)`,
      `📞 ტელეფონი: ${phone}`,
      note ? `📝 შენიშვნა: ${note}` : "",
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    setConfirm(ref);
    setSlot("");
  };

  const stat = (icon: LucideIcon, l: L) => {
    const I = icon;
    return (
      <span className="flex min-h-14 min-w-0 items-center justify-center gap-2 rounded-lg border border-meridian-forest/20 bg-card px-2.5 py-2 text-xs leading-relaxed text-meridian-forest sm:px-4 sm:text-sm">
        <I size={16} className="shrink-0 text-meridian-orange" /> {t(l)}
      </span>
    );
  };

  const input = "w-full rounded-xl border border-border bg-card px-4 py-3 text-base outline-none focus:border-meridian-forest";

  return (
    <div className="meridian-page overflow-x-hidden bg-background">
      <Seo
        title={t({ en: "Meridian - Nature Explorers | School Outdoor Program", ka: "მერიდიანი - ბუნების მაძიებლები | სასკოლო პროგრამა" })}
        description={t({
          en: "A safe 4-hour outdoor educational adventure for students aged 8-15 in Kutaisi & Imereti, led by GMGA certified guides.",
          ka: "4-საათიანი უსაფრთხო საგანმანათლებლო თავგადასავალი 8-15 წლის მოსწავლეებისთვის ქუთაისსა და იმერეთში.",
        })}
        path="/meridian"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />

      {/* HERO */}
      <MeridianHero />
      <section className="border-b border-border py-4 sm:py-6">
        <div className="container-luxe text-center">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4">
            {stat(Award, { ka: "3 ასაკობრივი დონე", en: "3 age levels" })}
            {stat(Clock, { ka: "4 საათი", en: "4 hours" })}
            {stat(ShieldCheck, { ka: "მცირე გუნდები • საკუთარი გამყოლი", en: "Small teams • Dedicated guide" })}
            {stat(Users, { ka: "მაქს. 30 მოსწავლე", en: "Max 30 students" })}
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
            {t({
              ka: "ეს არ არის ჩვეულებრივი ექსკურსია - ეს არის 4-საათიანი უსაფრთხო გარე თავგადასავალი 8-15 წლის მოსწავლეებისთვის, სადაც ბავშვები თამაშით ეცნობიან რუკას, კომპასს, ბუნების ჯაჭვს, ამინდსა და უსაფრთხოების წესებს.",
              en: "This is not an ordinary excursion - it is a safe 4-hour outdoor adventure for students aged 8-15, where kids learn maps, compass, the food chain, weather and safety rules through play.",
            })}
          </p>
        </div>
      </section>

      {/* WHY */}
      <section className="py-10 sm:py-16">
        <div className="container-luxe">
          <h2 className="mb-8 text-center font-serif text-2xl leading-snug text-meridian-forest sm:text-3xl md:text-4xl">{t({ ka: "რატომ მერიდიანი?", en: "Why Meridian?" })}</h2>
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-muted/50 p-4 sm:p-7">
              <h3 className="mb-4 text-lg font-medium text-muted-foreground">{t({ ka: "ჩვეულებრივი ექსკურსია", en: "Ordinary excursion" })}</h3>
              {[
                { ka: "პასიური დათვალიერება", en: "Passive sightseeing" },
                { ka: "ერთნაირი აქტივობა ყველა ასაკზე", en: "Same activity for all ages" },
                { ka: "ხმაური და აურზაური", en: "Noise and chaos" },
              ].map((x) => (
                <p key={x.en} className="flex items-center gap-3 py-1.5 text-muted-foreground"><X size={18} className="shrink-0" /> {t(x)}</p>
              ))}
            </div>
            <div className="rounded-lg border-2 border-meridian-orange bg-meridian-forest p-4 sm:p-7 text-primary-foreground shadow-xl">
              <h3 className="mb-4 text-lg font-medium">{t({ ka: "მერიდიანი", en: "Meridian" })}</h3>
              {[
                { ka: "აქტიური კვლევა და მისიები", en: "Active research and missions" },
                { ka: "3 ასაკობრივი დონე", en: "3 age levels" },
                { ka: "მცირე გუნდები • საკუთარი გამყოლი", en: "Small teams • Dedicated guide" },
                { ka: "არაშეჯიბრებითი გუნდური ფინალი", en: "Non-competitive team finale" },
              ].map((x) => (
                <p key={x.en} className="flex items-center gap-3 py-1.5"><Check size={18} className="shrink-0 text-meridian-orange" /> {t(x)}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LEVELS */}
      <section id="levels" className="scroll-mt-24 py-10 sm:py-16">
        <div className="container-luxe">
          <h2 className="mb-8 text-center font-serif text-2xl leading-snug text-meridian-forest sm:text-3xl md:text-4xl">{t({ ka: "3 ასაკობრივი დონე", en: "3 age levels" })}</h2>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
            {levels.map((l) => (
              <Button variant="ghost"
                key={l.id}
                onClick={() => setLevel(l.id)}
                className={`block h-auto min-w-0 whitespace-normal min-h-16 rounded-lg border-2 px-1.5 py-3 text-center text-xs sm:p-4 sm:text-left sm:text-sm transition ${level === l.id ? `${l.ring} ${l.bg} text-primary-foreground shadow-lg hover:text-primary-foreground hover:${l.bg}` : "border-border bg-card hover:border-foreground/30"}`}
              >
                <span className="block font-medium sm:hidden">{["I", "II", "III"][l.id - 1]} {t({ ka: "დონე", en: "level" })}<span className="mt-1 block">{["8-9", "10-12", "13-15"][l.id - 1]} {t({ ka: "წ.", en: "yrs" })}</span></span>
                <span className="hidden font-medium sm:block">{t(l.tab)}</span>
                <span className={`mt-1 hidden text-sm sm:block ${level === l.id ? "opacity-90" : "text-muted-foreground"}`}>{t(l.meta)}</span>
              </Button>
            ))}
          </div>

          <div className="mt-5 grid gap-6 sm:mt-8 lg:grid-cols-2">
            <div className="self-start">
              <Button variant="ghost" onClick={() => setZoom(true)} aria-label={t({ ka: "რუკის გადიდება", en: "Enlarge map" })} className={`group block h-auto w-full overflow-hidden rounded-lg border-2 p-0 ${cur.ring} bg-card`}>
                <img key={level} src={routeMaps[level]} alt={t(cur.tab)} loading="eager" decoding="sync" className="aspect-[16/9] w-full object-contain" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setZoom(true)} className="mx-auto mt-2 flex h-auto min-h-11 max-w-full whitespace-normal text-xs text-muted-foreground sm:text-sm">
                <ZoomIn /> {t({ ka: "დააჭირე რუკის გასადიდებლად", en: "Tap to enlarge map" })}
              </Button>
            </div>
            <ol className="meridian-timeline space-y-0">
              {cur.steps.map((s, i) => (
                <li key={i} className="relative flex min-h-14 items-center gap-3 py-2.5">
                  <span className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${cur.bg} font-medium text-primary-foreground`}>{i + 1}</span>
                  <span className="text-sm">{t(s)}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 bg-meridian-forest/5 p-4 sm:p-7">
            <h3 className="mb-5 text-center font-serif text-2xl text-meridian-forest">{t({ ka: "რას წაიღებს ბავშვი 4 საათიდან?", en: "What will a child take away from 4 hours?" })}</h3>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { i: Compass, l: { ka: "რუკისა და კომპასის რეალური გამოცდილება", en: "Real map and compass experience" } },
                { i: Leaf, l: { ka: "ბუნებაზე ზრუნვის ჩვევა", en: "A habit of caring for nature" } },
                { i: ShieldCheck, l: { ka: "უსაფრთხოების და 112-ის წესები", en: "Safety and 112 rules" } },
                { i: Award, l: { ka: "სახელობითი სერტიფიკატი და სამახსოვრო", en: "Personal certificate and keepsake" } },
              ].map(({ i: I, l }) => (
                <div key={l.en} className="flex flex-col items-center gap-2 text-center text-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-meridian-orange/15 text-meridian-orange"><I size={22} /></span>
                  {t(l)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Dialog open={zoom} onOpenChange={setZoom}>
        <DialogContent className="max-w-4xl [&>button]:grid [&>button]:h-11 [&>button]:w-11 [&>button]:place-items-center">
          <DialogTitle>{t(cur.tab)}</DialogTitle>
          <img key={level} src={routeMaps[level]} alt={t(cur.tab)} className={`w-full rounded-lg border-2 ${cur.ring}`} />
        </DialogContent>
      </Dialog>

      {/* SAFETY */}
      <section className="py-10 sm:py-16">
        <div className="container-luxe">
          <h2 className="mb-8 text-center font-serif text-2xl leading-snug text-meridian-forest sm:text-3xl md:text-4xl">{t({ ka: "უსაფრთხოება და მშობლის სიმშვიდე", en: "Safety and parents' peace of mind" })}</h2>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { i: ShieldCheck, h: { ka: "მცირე გუნდები და ინდივიდუალური ყურადღება", en: "Small Teams & Personal Attention" }, p: { ka: `ბავშვები ნაწილდებიან მცირე, ასაკზე მორგებულ ქვეჯგუფებად (${meridianTeamSize.min}-${meridianTeamSize.max} ბავშვი) და თითოეულ გუნდს მთელი ექსპედიციის განმავლობაში ახლავს საკუთარი გამყოლი აფთიაქითა და რაციით.`, en: `Children are divided into small, age-appropriate subgroups (${meridianTeamSize.min}-${meridianTeamSize.max} children), and each team is accompanied throughout the expedition by its own dedicated guide with a first-aid kit and radio.` } },
              { i: Eye, h: { ka: "დამკვირვებელთა ზონა", en: "Observer zone" }, p: { ka: "მშობლებისა და მასწავლებლებისთვის გამოყოფილი მშვიდი, ჩრდილიანი სივრცე ჩაურევლად დასაკვირვებლად.", en: "A calm, shaded space for parents and teachers to watch without interfering." } },
              { i: FileCheck, h: { ka: "N719 ბრძანების სტანდარტი", en: "Georgian school excursion safety standard (Order N719)" }, p: { ka: "წინასწარ შემოწმებული უსაფრთხო მარშრუტები წყლის და ციცაბო მონაკვეთების გარეშე.", en: "Pre-checked safe routes without water or steep sections." } },
              { i: CloudRain, h: { ka: "წვიმაგამძლე კომფორტი", en: "Rain-ready comfort" }, p: { ka: "ლამინირებული ინვენტარი, წვიმის ტენტი და პორტატული ტუალეტის კარავი ბაზაზე.", en: "Laminated materials, a rain tent and a portable toilet tent at base." } },
            ].map(({ i: I, h, p }) => (
              <div key={h.en} className="rounded-lg border border-border bg-card p-4 sm:p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-meridian-sky/10 text-meridian-sky"><I size={24} /></span>
                <h3 className="mt-4 font-medium text-meridian-forest">{t(h)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(p)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKING GAME */}
      <MeridianPackingGame />

      {/* BOOKING */}
      <section id="booking" className="scroll-mt-24 py-10 sm:py-16">
        <div className="container-luxe">
          <div className="text-center">
            <span className="inline-block rounded-full border border-meridian-orange/40 bg-meridian-orange/10 px-3 py-1 text-xs text-meridian-orange">{t({ ka: "საცდელი დაჯავშნის რეჟიმი", en: "Demo Booking Mode" })}</span>
            <h2 className="mt-3 font-serif text-2xl leading-snug text-meridian-forest sm:text-3xl md:text-4xl">{t({ ka: "დაჯავშნე ექსპედიცია", en: "Book an expedition" })}</h2>
          </div>
          <form onSubmit={submit} className="mt-8 grid gap-6 rounded-lg border border-border bg-card p-4 sm:p-6 md:p-8 lg:grid-cols-2">
            <div className="min-w-0 space-y-6">
              <div>
                <p className="mb-2 text-sm font-medium">1. {t({ ka: "ვინ ჯავშნის?", en: "Who is booking?" })}</p>
                <div className="grid grid-cols-2 gap-2">
                  {([["school", School, { ka: "სკოლა / კლასი (მაქს. 30 ბავშვი)", en: "School / class (max 30 kids)" }], ["parent", Heart, { ka: "მშობელი / მცირე ჯგუფი", en: "Parent / small group" }]] as const).map(([id, I, l]) => (
                    <Button variant="ghost" type="button" key={id} onClick={() => setWho(id)} className={`flex h-auto min-h-11 min-w-0 items-center gap-2 whitespace-normal rounded-lg border-2 p-3 text-left text-sm ${who === id ? "border-meridian-forest bg-meridian-forest/10" : "border-border"}`}>
                      <I size={18} className="shrink-0 text-meridian-forest" /> {t(l)}
                    </Button>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {levels.map((l) => (
                    <Button variant="ghost" type="button" key={l.id} onClick={() => setBLevel(l.id)} className={`h-auto min-h-11 whitespace-normal rounded-lg border-2 p-2 text-sm ${bLevel === l.id ? `${l.ring} ${l.bg} text-primary-foreground` : "border-border"}`}>
                      {["I", "II", "III"][l.id - 1]} · {["8-9", "10-12", "13-15"][l.id - 1]}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">2. {t({ ka: "აირჩიე თარიღი", en: "Pick a date" })}</p>
                <div className="flex w-full justify-center rounded-lg border border-border">
                  <Calendar
                    className="meridian-calendar"
                    classNames={{
                      months: "rdp-months", month: "rdp-month",
                      caption: "rdp-caption relative flex items-center justify-center",
                      caption_label: "rdp-caption_label font-medium",
                      nav_button: "rdp-nav_button inline-flex items-center justify-center rounded-md border border-border bg-card hover:bg-accent",
                      nav_button_previous: "absolute left-0", nav_button_next: "absolute right-0",
                      head_row: "rdp-head_row", row: "rdp-row mt-1",
                      head_cell: "rdp-head_cell text-xs font-normal text-muted-foreground",
                      cell: "rdp-cell relative p-0 text-center text-sm",
                      day: "rdp-day rounded-md p-0 text-sm hover:bg-accent focus-visible:outline focus-visible:outline-ring",
                    }}
                    mode="single"
                    locale={lang === "ka" ? ka : enUS}
                    weekStartsOn={1}
                    formatters={{ formatWeekdayName: (day) => lang === "ka" ? ["კვ", "ორშ", "სამ", "ოთხ", "ხუთ", "პარ", "შაბ"][day.getDay()] : day.toLocaleDateString("en-US", { weekday: "short" }) }}
                    labels={{ labelNext: () => t({ ka: "შემდეგი თვე", en: "Next month" }), labelPrevious: () => t({ ka: "წინა თვე", en: "Previous month" }) }}
                    selected={date}
                    onSelect={(d) => { setDate(d); setSlot(""); }}
                    disabled={(d) => !isAvailable(d)}
                    fromDate={today}
                    modifiers={{ available: isAvailable, full: (d) => d >= today && d <= lastDay && isFull(d) }}
                    modifiersClassNames={{ available: "text-meridian-forest font-semibold", full: "line-through opacity-40" }}
                  />
                </div>
                <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-meridian-forest" />{t({ ka: "თავისუფალი", en: "Available" })}</span>
                  <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />{t({ ka: "დაკავებული", en: "Full" })}</span>
                </div>
              </div>
            </div>

            <div className="min-w-0 space-y-6">
              <div>
                <p className="mb-2 text-sm font-medium">3. {t({ ka: "აირჩიე სესია", en: "Pick a session" })}</p>
                {!date && <p className="text-sm text-muted-foreground">{t({ ka: "ჯერ აირჩიე თარიღი", en: "Choose a date first" })}</p>}
                {date && (
                  <div className="space-y-2">
                    {slots.map((s) => {
                      const taken = slotBooked(s.id);
                      return (
                        <Button variant="ghost" type="button" key={s.id} disabled={taken} onClick={() => setSlot(s.id)} className={`flex h-auto min-h-12 w-full flex-wrap items-center justify-between gap-2 whitespace-normal rounded-lg border-2 p-3 text-left text-sm disabled:opacity-50 ${slot === s.id ? "border-meridian-forest bg-meridian-forest/10" : "border-border"}`}>
                          {t(s.l)}
                          <span className={`rounded-full px-2 py-0.5 text-xs ${taken ? "bg-muted text-muted-foreground" : "bg-meridian-forest/15 text-meridian-forest"}`}>
                            {taken ? t({ ka: "დაჯავშნილია (საცდელი)", en: "Booked (demo)" }) : t({ ka: "თავისუფალია", en: "Available" })}
                          </span>
                        </Button>
                      );
                    })}
                  </div>
                )}
              </div>
              <div className="space-y-3">
                <p className="text-sm font-medium">4. {t({ ka: "დეტალები", en: "Details" })}</p>
                <input className={input} required value={name} onChange={(e) => setName(e.target.value)} maxLength={100} placeholder={t(who === "school" ? { ka: "სკოლა / კლასი", en: "School / class" } : { ka: "მშობლის სახელი", en: "Parent name" })} />
                <div>
                  <div className="mb-2 flex justify-between text-sm"><span>{t({ ka: "ბავშვების რაოდენობა", en: "Number of children" })}</span><b>{kids}</b></div>
                  <Slider className="min-h-11" min={1} max={30} step={1} value={[kids]} onValueChange={(v) => setKids(v[0])} />
                </div>
                <div className="rounded-xl bg-meridian-orange/10 p-3 text-sm">
                  <div className="flex justify-between"><span>{t({ ka: "საპილოტე ფასი", en: "Pilot price" })}: {PRICE} ₾ × {kids}</span><b className="text-meridian-orange">{total} ₾</b></div>
                  <p className="mt-1 text-xs text-muted-foreground">{t({ ka: "ტრანსპორტი ფასში არ შედის", en: "Transport is not included" })}</p>
                </div>
                <input className={input} required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} placeholder={t({ ka: "საკონტაქტო ტელეფონი", en: "Contact phone" })} />
                <textarea className={input} rows={2} value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} placeholder={t({ ka: "შენიშვნა (არასავალდებულო)", en: "Note (optional)" })} />
                <Button variant="ghost" type="submit" disabled={!canSubmit} className="h-auto min-h-[52px] whitespace-normal flex w-full items-center justify-center gap-2 rounded-full bg-meridian-forest px-6 py-3.5 font-medium text-primary-foreground transition hover:bg-meridian-forest/90 hover:text-primary-foreground disabled:opacity-40">
                  <MessageCircle size={18} /> {t({ ka: "დაადასტურე ჯავშანი და გაგზავნე WhatsApp-ზე", en: "Confirm and send via WhatsApp" })}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </section>

      <Dialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)}>
        <DialogContent className="text-center [&>button]:grid [&>button]:h-11 [&>button]:w-11 [&>button]:place-items-center">
          <DialogTitle className="font-serif text-2xl text-meridian-forest">{t({ ka: "ჯავშანი მიღებულია (საცდელი)", en: "Booking received (demo)" })}</DialogTitle>
          <p className="text-muted-foreground">{t({ ka: "ჯავშნის ნომერი", en: "Booking reference" })}</p>
          <p className="font-mono text-2xl text-meridian-orange">{confirm}</p>
          <p className="text-sm text-muted-foreground">{t({ ka: "გასაგზავნად WhatsApp-ში დააჭირეთ Send-ს.", en: "Press Send in WhatsApp to deliver it." })}</p>
        </DialogContent>
      </Dialog>

      {/* CONTACT */}
      <section className="pb-24 pt-8">
        <div className="container-luxe flex flex-col items-center gap-4 text-center">
          <p className="flex items-center gap-2 text-lg text-meridian-forest"><Phone size={18} /> {lang === "ka" ? "თამარი" : "Tamar"} • +995 593 43 53 83</p>
          <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-meridian-forest px-6 py-3 text-primary-foreground hover:opacity-90">
            <MessageCircle size={18} /> WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};

export default Meridian;
