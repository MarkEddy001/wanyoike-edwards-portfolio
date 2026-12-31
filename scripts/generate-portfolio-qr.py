#!/usr/bin/env python3
"""Generate the committed QR SVG for the portfolio live URL."""

from pathlib import Path

import qrcode
import qrcode.image.svg

# Keep in sync with src/lib/portfolio-config.ts and the site-url.ts fallback.
PORTFOLIO_LIVE_URL = "https://wanyoike-edwards-portfolio.vercel.app"

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "qr" / "portfolio-live.svg"


def main() -> None:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    image = qrcode.make(
        PORTFOLIO_LIVE_URL,
        image_factory=qrcode.image.svg.SvgPathImage,
        border=2,
    )
    image.save(OUTPUT)
    print(f"Wrote {OUTPUT} for {PORTFOLIO_LIVE_URL}")


if __name__ == "__main__":
    main()
