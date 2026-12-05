import { Link } from "react-router-dom";
import { siteConfig } from "@/data/tours";
import logo from "@/assets/mm-travel-logo.png";

export const Logo = ({ className = "", size = 44, light = false }: { className?: string; size?: number; light?: boolean }) => (
  <Link to="/" className={`group inline-flex items-center ${className}`} aria-label={siteConfig.name}>
    <img
      src={logo}
      alt={siteConfig.name}
      width={Math.round(size * 1.71)}
      height={size}
      decoding="sync"
      className="block shrink-0 object-contain transition-opacity group-hover:opacity-90"
      style={{
        height: size,
        width: "auto",
        filter: light
          ? "brightness(0) invert(1) drop-shadow(0 2px 8px hsl(var(--foreground) / 0.45))"
          : undefined,
      }}
    />
  </Link>
);
