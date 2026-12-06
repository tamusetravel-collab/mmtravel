import { useEffect, useRef, useState, ReactNode } from "react";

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
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const show = () => {
      if (delay > 0) {
        timer = setTimeout(() => setVisible(true), Math.min(delay, 180));
      } else {
        setVisible(true);
      }
    };

    // Immediately show elements already in or above the viewport (plus preload margin)
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 180) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 180) {
          show();
          obs.disconnect();
        }
      },
      { threshold: 0, rootMargin: "180px 0px 180px 0px" },
    );
    obs.observe(el);

    const onScroll = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight + 180) {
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
  }, [delay]);

  return (
    <div ref={ref} className={`reveal ${visible ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
};
