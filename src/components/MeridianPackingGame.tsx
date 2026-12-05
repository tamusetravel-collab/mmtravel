import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, PartyPopper, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/i18n/LanguageProvider";
import { meridianPackingItems as items } from "@/data/meridian";

function ItemIllustration({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 100 80" className="packing-illustration" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      {id === "shoes" && <>
        <path className="fill-meridian-orange/20 text-meridian-orange" d="M16 49 24 25l18 5 12 18 26 9q9 4 5 13H13q-4-13 3-21Z" />
        <path className="fill-card text-meridian-forest" d="M12 63h74v8H12z" />
        <path className="text-meridian-forest" d="m36 38 10-5m-4 13 11-5m-4 13 10-5M22 45l7 3" />
      </>}
      {id === "clothes" && <>
        <path className="fill-meridian-sky/20 text-meridian-sky" d="m31 15-21 15 12 17 12-6v31h32V41l12 6 12-17-21-15-11 5H42Z" />
        <path className="text-meridian-forest" d="M39 17q11 20 22 0M44 43h13v14H44z" />
      </>}
      {id === "raincoat" && <>
        <path className="fill-meridian-orange/20 text-meridian-orange" d="M31 12q-17 0-18 23l-6 26 13 4 5-23-3 30h41l-3-30 5 23 13-4-6-26q-1-23-18-23Z" />
        <path className="text-meridian-forest" d="M31 12q12 26 23 0M43 31v41M28 54h8m14 0h8" />
        <path className="fill-card text-meridian-sky" d="M76 17h13v23l-9 11q-7 6-13-2l9-11Z" />
      </>}
      {id === "water" && <>
        <rect className="fill-meridian-forest/20 text-meridian-forest" x="40" y="5" width="20" height="12" rx="3" />
        <path className="fill-meridian-sky/20 text-meridian-sky" d="M38 17h24v9l8 11v32q0 7-8 7H38q-8 0-8-7V37l8-11Z" />
        <path className="fill-card text-meridian-sky" d="M30 44h40v20H30z" />
        <path className="fill-meridian-sky/20 text-meridian-sky" d="M50 47q-13 14 0 14t0-14Z" />
      </>}
      {id === "snack" && <>
        <path className="fill-meridian-orange/20 text-meridian-orange" d="M22 36q9-17 23-7 18-12 27 3 12 22-8 37-10 7-19 0-11 7-21-4-12-15-2-29Z" />
        <path className="text-meridian-forest" d="M45 29V17" />
        <path className="fill-meridian-forest/20 text-meridian-forest" d="M45 24q4-17 21-14-3 16-21 14Z" />
        <path className="text-meridian-orange" d="M29 40q-6 7-1 17" />
      </>}
      {id === "cap" && <>
        <path className="fill-meridian-forest/20 text-meridian-forest" d="M19 54q-1-36 31-36 31 0 31 36Z" />
        <path className="fill-meridian-orange/20 text-meridian-orange" d="M19 54h62l12 9q-45 16-86 0Z" />
        <path className="text-meridian-forest" d="M50 18q-13 13-13 35M50 18q13 13 13 35" />
        <circle className="fill-meridian-orange text-meridian-orange" cx="50" cy="16" r="4" />
      </>}
    </svg>
  );
}

function Backpack() {
  return <svg viewBox="0 0 200 230" className="h-full w-full" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <path className="text-meridian-forest" d="M74 41V28q0-17 26-17t26 17v13M46 67q-26 1-26 34v87M154 67q26 1 26 34v87" />
    <path className="fill-meridian-forest/20 text-meridian-forest" d="M42 106H20v76q0 15 22 15m116-91h22v76q0 15-22 15" />
    <path className="fill-meridian-forest text-meridian-forest" d="M40 75q0-37 60-37t60 37v120q0 21-23 21H63q-23 0-23-21Z" />
    <path className="fill-card/20 text-primary-foreground/60" d="M45 76q55 25 110 0M54 102v86m92-86v86" />
    <rect className="fill-meridian-orange text-meridian-orange" x="57" y="125" width="86" height="67" rx="16" />
    <path className="text-primary-foreground" d="M67 140h66m-13 0v9" />
    <rect className="fill-card text-card" x="79" y="62" width="42" height="38" rx="6" />
    <path className="text-meridian-orange" d="m100 68 10 13-10 13-10-13Z" />
    <path className="text-meridian-forest" d="M64 216v6m72-6v6" />
  </svg>;
}

export function MeridianPackingGame() {
  const { t } = useLang();
  const [packed, setPacked] = useState<Set<string>>(new Set());
  const [flying, setFlying] = useState<Record<string, CSSProperties>>({});
  const bagRef = useRef<HTMLDivElement>(null);
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const pack = (id: string, button: HTMLButtonElement) => {
    if (packed.has(id) || timers.current.has(id)) return;
    const target = bagRef.current?.getBoundingClientRect();
    if (!target) return;
    const origin = button.getBoundingClientRect();
    setFlying((previous) => ({ ...previous, [id]: {
      "--pack-x": `${target.left + target.width / 2 - origin.left - origin.width / 2}px`,
      "--pack-y": `${target.top + target.height / 2 - origin.top - origin.height / 2}px`,
    } as CSSProperties }));
    timers.current.set(id, setTimeout(() => {
      setPacked((previous) => new Set(previous).add(id));
      setFlying((previous) => { const next = { ...previous }; delete next[id]; return next; });
      timers.current.delete(id);
    }, 450));
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current.clear();
    setFlying({});
    setPacked(new Set());
  };

  return <section id="packing" className="pb-8 pt-12">
    <div className="container-luxe max-w-5xl">
      <h2 className="text-center font-serif text-2xl leading-snug text-meridian-forest sm:text-3xl md:text-4xl">{t({ ka: "ჩაალაგე მკვლევრის ზურგჩანთა!", en: "Pack the explorer's backpack!" })}</h2>
      <div className={`packing-stage ${packed.size === items.length ? "is-complete" : ""}`}>
        <div className="packing-center">
          <div ref={bagRef} className="packing-backpack">
            <div key={packed.size} className={packed.size ? "packing-bounce h-full" : "h-full"}><Backpack /></div>
            <span className="packing-counter flex h-11 w-11 items-center justify-center rounded-full border-2 border-meridian-forest/20 bg-card text-base font-semibold text-meridian-forest" aria-live="polite" aria-label={t({ ka: "ჩალაგებული ნივთები", en: "Packed items" })}>{packed.size}/6</span>
          </div>
          <div className="packing-progress" role="progressbar" aria-label={t({ ka: "ჩალაგების პროგრესი", en: "Packing progress" })} aria-valuemin={0} aria-valuemax={6} aria-valuenow={packed.size}>
            {items.map((item, index) => <span key={item.id} className={index < packed.size ? "bg-meridian-forest" : "bg-meridian-forest/15"} />)}
          </div>
        </div>
        {items.map((item, index) => <div key={item.id} className={`packing-slot packing-slot-${index}`}>
          <Button type="button" variant="outline" aria-label={t(item)} disabled={packed.has(item.id) || Boolean(flying[item.id])} onClick={(event) => pack(item.id, event.currentTarget)} style={flying[item.id]} className={`packing-item ${packed.has(item.id) ? "is-packed" : ""} ${flying[item.id] ? "is-flying" : ""}`}>
            <ItemIllustration id={item.id} /><span>{t(item)}</span>
          </Button>
        </div>)}
        <div className="packing-summary">
          <div className="packing-chips" aria-label={t({ ka: "ჩალაგებული ნივთები", en: "Packed items" })}>
            {items.filter((item) => packed.has(item.id)).map((item) => <Button key={item.id} type="button" variant="ghost" className="h-auto min-h-11 max-w-full whitespace-normal rounded-full bg-meridian-forest/10 px-2.5 py-1 text-xs text-meridian-forest hover:bg-meridian-forest/20" onClick={() => setPacked((previous) => { const next = new Set(previous); next.delete(item.id); return next; })} aria-label={t({ ka: `ამოალაგე: ${item.ka}`, en: `Unpack: ${item.en}` })}><Check className="h-3 w-3" />{t(item)}</Button>)}
          </div>
          <Button type="button" variant="ghost" size="sm" onClick={reset} disabled={!packed.size && !Object.keys(flying).length} className="mt-2 min-h-11 text-muted-foreground"><RotateCcw />{t({ ka: "თავიდან", en: "Reset" })}</Button>
        </div>
      </div>
      {packed.size === items.length && <div role="status" className="packing-celebration mx-auto flex max-w-xl items-center justify-center gap-3 rounded-lg bg-meridian-forest px-5 py-4 text-center text-sm text-primary-foreground"><PartyPopper className="shrink-0 text-meridian-orange" />{t({ ka: "ყოჩაღ! ზურგჩანთა მზადაა ექსპედიციისთვის!", en: "Well done! The backpack is ready for the expedition!" })}</div>}
    </div>
  </section>;
}