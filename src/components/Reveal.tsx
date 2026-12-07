import { useEffect, useRef, useState, ReactNode } from "react";

const isMobileViewport = () =>
  typeof window !== "undefined" && window.innerWidth < 768;

export const Reveal = ({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  // Render immediately on mobile viewports so fast scrolling never shows blank white gaps.
  const [visible, setVisible] = useState<boolean>(() => isMobileViewport());

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const show = () => {
      if (delay > 0) {
        timer = setTimeout(() => setVisible(true), Math.min(delay, 120));
      } else {
        setVisible(true);
      }
    };

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 240) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 240) {
          show();
          obs.disconnect();
        }
      },
      { threshold: 0, rootMargin: "240px 0px 240px 0px" },
    );
    obs.observe(el);

    const onScroll = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight + 240) {
        setVisible(true);
        obs.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (timer) clearTimeout(timer);
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [delay, visible]);

  return (
    <div ref={ref} className={`reveal ${visible ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
};
