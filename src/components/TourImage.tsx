import { useEffect, useState } from "react";
import { FALLBACK_IMAGE, getTourImage } from "@/data/images";
import { cn } from "@/lib/utils";

interface TourImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  fallback?: string;
}

export const TourImage = ({ src, fallback = FALLBACK_IMAGE, onError, onLoad, className, ...props }: TourImageProps) => {
  const [current, setCurrent] = useState(src);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCurrent(src);
    setLoaded(false);
  }, [src]);

  return (
    <img
      {...props}
      src={current}
      loading={props.loading ?? (props.fetchPriority === "high" ? "eager" : "lazy")}
      decoding={props.decoding ?? "async"}
      className={cn("bg-muted transition-opacity duration-300", loaded ? "opacity-100" : "opacity-70", className)}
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
