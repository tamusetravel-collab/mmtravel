import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Images, Maximize2 } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { TourImage } from "@/components/TourImage";
import { getTourPreview } from "@/data/tourImagePreviews";

interface TourGalleryProps {
  images: string[];
  title: string;
  expanded?: boolean;
}

export const TourGallery = ({ images, title, expanded = false }: TourGalleryProps) => {
  const { t } = useLang();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const visibleImages = expanded ? images.slice(0, 8) : images.slice(0, 6);
  const isOpen = activeIndex !== null;

  const showPrevious = () => {
    setActiveIndex((current) => (current === null ? 0 : (current - 1 + images.length) % images.length));
  };

  const showNext = () => {
    setActiveIndex((current) => (current === null ? 0 : (current + 1) % images.length));
  };

  useEffect(() => {
    if (!isOpen || activeIndex === null || images.length < 2) return;
    const nextUrl = images[(activeIndex + 1) % images.length];
    const prevUrl = images[(activeIndex - 1 + images.length) % images.length];
    for (const url of [nextUrl, prevUrl]) {
      const pre = new window.Image();
      pre.src = url;
    }
  }, [isOpen, activeIndex, images]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, images.length]);

  if (images.length === 0) return null;

  return (
    <>
      <div className={expanded ? "grid grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[180px]" : "grid gap-4 sm:grid-cols-2"}>
        {visibleImages.map((image, index) => {
          const featuredTile = expanded && index === 0;
          const finalCollectionTile = expanded && index === visibleImages.length - 1 && images.length > visibleImages.length;
          return (
            <Button
              key={image}
              type="button"
              variant="ghost"
              onClick={() => setActiveIndex(index)}
              aria-label={t({ en: `Open photo ${index + 1}`, ka: `გახსენი ფოტო ${index + 1}` })}
              className={`group relative h-auto w-full overflow-hidden rounded-md p-0 ${
                featuredTile
                  ? "col-span-2 row-span-2 min-h-[300px] md:min-h-0"
                  : finalCollectionTile
                    ? "col-span-2 aspect-[2/1] md:aspect-auto"
                    : "aspect-[4/3] md:aspect-auto"
              }`}
            >
              <TourImage
                src={getTourPreview(image)}
                alt={`${title} - ${t({ en: "photo", ka: "ფოტო" })} ${index + 1}`}
                loading={index < 2 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-foreground/0 transition-colors group-hover:bg-foreground/20" />
              <Maximize2 className="absolute right-3 top-3 h-5 w-5 text-background opacity-0 drop-shadow-md transition-opacity group-hover:opacity-100" />
              {finalCollectionTile && (
                <span className="absolute inset-0 flex items-center justify-center bg-foreground/55 px-4 text-center font-serif text-lg text-background backdrop-blur-[2px] whitespace-normal">
                  <Images className="mr-2 h-5 w-5" />
                  {t({ en: `View all ${images.length}`, ka: `ყველა ფოტო · ${images.length}` })}
                </span>
              )}
            </Button>
          );
        })}
      </div>

      <Dialog open={isOpen} onOpenChange={(open) => !open && setActiveIndex(null)}>
        <DialogContent className="h-[92vh] w-[96vw] max-w-[1400px] border-gold/20 bg-foreground/95 p-3 shadow-2xl sm:rounded-md md:p-6 [&>button]:z-20 [&>button]:text-background">
          <DialogTitle className="sr-only">{title}</DialogTitle>
          <DialogDescription className="sr-only">
            {t({ en: "Tour photo gallery", ka: "ტურის ფოტოგალერეა" })}
          </DialogDescription>
          {activeIndex !== null && (
            <div className="relative flex h-full min-h-0 items-center justify-center">
              <TourImage
                src={images[activeIndex]}
                alt={`${title} - ${t({ en: "photo", ka: "ფოტო" })} ${activeIndex + 1}`}
                loading="eager"
                fetchPriority="high"
                className="max-h-full max-w-full object-contain"
              />
              <Button
                type="button"
                size="icon"
                variant="secondary"
                onClick={showPrevious}
                aria-label={t({ en: "Previous photo", ka: "წინა ფოტო" })}
                className="absolute left-2 h-11 w-11 rounded-full border border-background/25 bg-foreground/65 text-background hover:bg-foreground/90 md:left-5"
              >
                <ChevronLeft />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="secondary"
                onClick={showNext}
                aria-label={t({ en: "Next photo", ka: "შემდეგი ფოტო" })}
                className="absolute right-2 h-11 w-11 rounded-full border border-background/25 bg-foreground/65 text-background hover:bg-foreground/90 md:right-5"
              >
                <ChevronRight />
              </Button>
              <p className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-foreground/70 px-4 py-2 text-xs text-background backdrop-blur-md md:bottom-4">
                {activeIndex + 1} / {images.length}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
