import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/i18n/LanguageProvider";
import logo from "@/assets/meridian/meridian_logo.png.asset.json";
import poster from "@/assets/meridian/meridian-hero-poster.webp.asset.json";
import heroVideo from "@/assets/meridian/meridian-hero.mp4.asset.json";
import mobileVideo from "@/assets/meridian/meridian-hero-mobile.mp4.asset.json";

export const MeridianHero = () => {
  const { t } = useLang();
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    block: "start",
  });
  const toggleAudio = () => {
    if (!video.current) return;
    video.current.muted = !muted;
    setMuted(!muted);
    void video.current.play().catch(() => { /* Keep the poster visible if playback is restricted. */ });
  };

  return (
    <section id="meridian-hero" className="meridian-hero relative isolate overflow-hidden">
      <img src={poster.url} alt="" aria-hidden="true" fetchPriority="high" loading="eager" width={960} height={540} className="absolute inset-0 h-full w-full object-cover object-center" />
      <video ref={video} autoPlay muted={muted} loop playsInline preload="metadata" poster={poster.url} onPlaying={() => setPlaying(true)} onError={() => setPlaying(false)} className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 motion-reduce:transition-none ${playing ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
        <source src={mobileVideo.url} media="(max-width: 767px)" type="video/mp4" />
        <source src={heroVideo.url} type="video/mp4" />
      </video>
      <div className="meridian-hero-scrim pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="meridian-hero-content relative z-10 flex flex-col items-center justify-center px-4 pb-16 pt-24 text-center sm:pb-12">
        <img src={logo.url} alt="მერიდიანი - Meridian" width={112} height={112} className="meridian-hero-logo mb-4 h-20 w-20 rounded-full object-contain sm:h-28 sm:w-28" />
        <h1 className="meridian-hero-title max-w-4xl font-serif text-2xl font-bold leading-snug sm:text-5xl">
          {t({ ka: "მერიდიანი - ბუნების მაძიებლები", en: "Meridian - Nature Explorers" })}
        </h1>
        <div className="meridian-hero-slogan mb-5 mt-3 flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-2 text-base font-medium sm:gap-x-4 sm:text-2xl">
          {[{ ka: "აღმოაჩინე", en: "Discover" }, { ka: "გამოიკვლიე", en: "Explore" }, { ka: "იმოქმედე", en: "Act" }].map((word, i) => (
            <span key={word.en} className="inline-flex items-center gap-2 sm:gap-4">
              {i > 0 && <span className="text-xs" aria-hidden="true">◆</span>}
              <span className={`meridian-slogan-word meridian-slogan-word-${i}`}>{t(word)}</span>
            </span>
          ))}
        </div>
        <div className="flex w-full max-w-md flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
          <Button onClick={() => scrollTo("booking")} className="meridian-hero-primary h-auto min-h-12 whitespace-normal rounded-lg px-7 py-3 font-medium">
            {t({ ka: "დაჯავშნე ექსპედიცია", en: "Book an expedition" })}
          </Button>
          <Button variant="outline" onClick={() => scrollTo("levels")} className="meridian-hero-secondary h-auto min-h-12 whitespace-normal rounded-lg px-7 py-3 font-medium">
            {t({ ka: "ნახე დონეები", en: "See levels" })}
          </Button>
        </div>
      </div>
      <Button variant="ghost" size="icon" onClick={toggleAudio} aria-pressed={!muted} aria-label={t(muted ? { ka: "ხმის ჩართვა", en: "Unmute video" } : { ka: "ხმის გამორთვა", en: "Mute video" })} title={t(muted ? { ka: "ხმის ჩართვა", en: "Unmute video" } : { ka: "ხმის გამორთვა", en: "Mute video" })} className="meridian-hero-audio absolute bottom-4 right-4 z-20 h-11 w-11 rounded-full sm:bottom-6 sm:right-6">
        {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
      </Button>
    </section>
  );
};