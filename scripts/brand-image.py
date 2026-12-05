#!/usr/bin/env python3
"""
Reusable MM Travel Georgia image branding & optimization tool.

Applies the white MM Travel logo watermark (bottom-right corner, balanced
proportional sizing, moderate opacity, and subtle drop shadow matching
existing branded site photos) and optimizes dimensions + WebP compression.

Usage:
  python3 scripts/brand-image.py <input_image> <output_image> [--max-dim 1400] [--quality 82]
"""

import argparse
import os
from pathlib import Path
from PIL import Image, ImageFilter, ImageOps

REPO_ROOT = Path(__file__).resolve().parent.parent
LOGO_PATH = REPO_ROOT / "public" / "images" / "logo-mark.png"


def make_white_watermark(logo_path: Path, target_width: int, opacity: float = 0.62) -> Image.Image:
    logo = Image.open(logo_path).convert("RGBA")
    bbox = logo.getbbox()
    if bbox:
        logo = logo.crop(bbox)

    scale = target_width / logo.width
    target_height = max(1, int(round(logo.height * scale)))
    logo = logo.resize((target_width, target_height), Image.Resampling.LANCZOS)

    alpha = logo.getchannel("A")
    white_alpha = alpha.point(lambda a: int(round(a * opacity)))
    white_logo = Image.new("RGBA", logo.size, (255, 255, 255, 0))
    white_logo.putalpha(white_alpha)

    # Subtle dark drop shadow so the white logo remains legible on bright snow & dark forest alike
    shadow_alpha = alpha.point(lambda a: int(round(a * 0.38)))
    shadow_pad = max(6, target_width // 24)
    canvas_w = target_width + shadow_pad * 2
    canvas_h = target_height + shadow_pad * 2

    shadow_layer = Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0))
    shadow_mask = Image.new("RGBA", logo.size, (0, 0, 0, 0))
    shadow_mask.putalpha(shadow_alpha)
    offset_x = shadow_pad + max(1, target_width // 120)
    offset_y = shadow_pad + max(2, target_width // 80)
    shadow_layer.paste(shadow_mask, (offset_x, offset_y), shadow_mask)
    blur_radius = max(2, target_width // 55)
    shadow_layer = shadow_layer.filter(ImageFilter.GaussianBlur(radius=blur_radius))

    shadow_layer.alpha_composite(white_logo, (shadow_pad, shadow_pad))
    return shadow_layer


def brand_and_optimize(
    src_path: Path,
    dest_path: Path,
    max_dim: int = 1400,
    quality: int = 82,
    opacity: float = 0.62,
    apply_watermark: bool = True,
) -> tuple[tuple[int, int], int]:
    im = ImageOps.exif_transpose(Image.open(src_path)).convert("RGBA")
    w, h = im.size
    if max(w, h) > max_dim:
        im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
        w, h = im.size

    if apply_watermark:
        short_side = min(w, h)
        wm_width = max(72, min(int(round(short_side * 0.21)), int(round(w * 0.26))))
        wm = make_white_watermark(LOGO_PATH, wm_width, opacity=opacity)
        margin_x = max(16, int(round(w * 0.032)))
        margin_y = max(14, int(round(h * 0.032)))
        # Account for shadow padding inside watermark canvas
        pad = max(6, wm_width // 24)
        pos_x = max(0, w - (wm.width - pad) - margin_x)
        pos_y = max(0, h - (wm.height - pad) - margin_y)
        im.alpha_composite(wm, (pos_x, pos_y))

    dest_path.parent.mkdir(parents=True, exist_ok=True)
    ext = dest_path.suffix.lower()
    rgb = im.convert("RGB")
    if ext == ".webp":
        rgb.save(dest_path, "WEBP", quality=quality, method=5)
    elif ext in (".jpg", ".jpeg"):
        rgb.save(dest_path, "JPEG", quality=quality, optimize=True, progressive=True)
    elif ext == ".png":
        # Preserve PNG format cleanly when overwriting existing .png paths
        rgb.save(dest_path, "PNG", optimize=True)
    else:
        rgb.save(dest_path)

    return im.size, os.path.getsize(dest_path)


def main() -> None:
    parser = argparse.ArgumentParser(description="Brand and optimize an image for MM Travel Georgia.")
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--max-dim", type=int, default=1400)
    parser.add_argument("--quality", type=int, default=82)
    parser.add_argument("--opacity", type=float, default=0.62)
    parser.add_argument("--no-watermark", action="store_true")
    args = parser.parse_args()

    size, nbytes = brand_and_optimize(
        args.input,
        args.output,
        max_dim=args.max_dim,
        quality=args.quality,
        opacity=args.opacity,
        apply_watermark=not args.no_watermark,
    )
    print(f"{args.output}: {size[0]}x{size[1]} ({nbytes // 1024} KB)")


if __name__ == "__main__":
    main()
