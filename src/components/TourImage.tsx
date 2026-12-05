import { useEffect, useRef, useState } from "react";
import { FALLBACK_IMAGE } from "@/data/images";
import { cn } from "@/lib/utils";

interface TourImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  fallback?: string;
}

export const TourImage = ({
  src,
  fallback = FALLBACK_IMAGE,
  onError,
  onLoad,
  className,
  fetchPriority,
  loading,
  decoding,
  ...props
}: TourImageProps) => {
  const [current, setCurrent] = useState(src);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setCurrent(src);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0 && el.getAttribute("src") === src) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const priorityProps = fetchPriority
    ? ({ fetchpriority: fetchPriority } as Record<string, string>)
    : undefined;

  return (
    <img
      {...props}
      {...priorityProps}
      ref={imgRef}
      src={current}
      loading={loading ?? (fetchPriority === "high" ? "eager" : "lazy")}
      decoding={decoding ?? (fetchPriority === "high" ? "sync" : "async")}
      className={cn(
        "bg-muted transition-opacity duration-150",
        loaded ? "opacity-100" : "opacity-80",
        className,
      )}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
      onError={(e) => {
        if (current !== fallback) setCurrent(fallback);
        onError?.(e);
      }}
    />
  );
};
